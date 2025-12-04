"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCheckoutSession = createCheckoutSession;
exports.handleStripeWebhook = handleStripeWebhook;
exports.confirmCheckoutSession = confirmCheckoutSession;
const stripe_1 = __importDefault(require("stripe"));
const service_model_1 = require("../../models/service.model");
const booking_repository_1 = require("../../repositories/api/booking.repository");
const stripe = new stripe_1.default(process.env.STRIPE_SECRET_KEY, {
    apiVersion: "2025-11-17.clover", // use current stable
});
async function createCheckoutSession(req, res) {
    try {
        const userId = req.user?.id; // assume auth middleware
        const { serviceId } = req.params;
        if (!userId)
            return res.status(401).json({ success: false, message: "Unauthorized" });
        const { bookingDate, timeSlot } = req.body;
        // Validate fields
        if (!bookingDate || !timeSlot) {
            return res.status(400).json({ success: false, message: "Booking date & timeSlot are required" });
        }
        // Validate service
        const service = await service_model_1.ServiceModel.findById(serviceId);
        if (!service)
            return res.status(404).json({ success: false, message: "Service not found" });
        const totalAmount = service.price; // 👈 AUTO PRICE
        const addressIndex = 0; // 👈 DEFAULT ADDRESS
        // Build metadata to persist necessary booking info inside session (string values)
        // const metadata = {
        //   userId,
        //   serviceId,
        //   bookingDate: bookingDate?.toString() || "",
        //   timeSlot: timeSlot || "",
        //   totalAmount: totalAmount?.toString() || "",
        //   addressIndex: addressIndex?.toString() ?? "0",
        // };
        const metadata = {
            userId: String(userId),
            serviceId: String(serviceId),
            bookingDate: String(bookingDate),
            timeSlot: String(timeSlot),
            totalAmount: String(totalAmount),
            addressIndex: "0",
        };
        // Create Checkout Session
        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            mode: "payment",
            line_items: [
                {
                    price_data: {
                        currency: "inr",
                        product_data: {
                            name: `${service.name}`,
                            description: service.description || "",
                        },
                        unit_amount: Math.round(Number(totalAmount) * 100), // in paise
                    },
                    quantity: 1,
                },
            ],
            metadata,
            success_url: `${process.env.CLIENT_SUCCESS_URL}?session_id={CHECKOUT_SESSION_ID}`,
            cancel_url: `${process.env.CLIENT_CANCEL_URL}`,
        });
        return res.status(200).json({ success: true, url: session.url, id: session.id });
    }
    catch (error) {
        console.error("createCheckoutSession error:", error);
        return res.status(500).json({ success: false, message: error.message || "Server error" });
    }
}
/**
 * Webhook: verifies signature and handles checkout.session.completed
 * Make sure to use raw body middleware for this route.
 */
async function handleStripeWebhook(req, res) {
    const sig = req.headers["stripe-signature"];
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;
    let event;
    try {
        if (!sig || !webhookSecret) {
            console.error("Missing signature or webhook secret");
            return res.status(400).send(`Webhook error: missing signature or secret`);
        }
        // req.body must be raw Buffer (Express raw middleware)
        const rawBody = req.rawBody;
        event = stripe.webhooks.constructEvent(rawBody, sig, webhookSecret);
    }
    catch (err) {
        console.error("Webhook signature verification failed:", err.message);
        return res.status(400).send(`Webhook Error: ${err.message}`);
    }
    // Handle the checkout.session.completed event
    if (event.type === "checkout.session.completed") {
        const session = event.data.object;
        try {
            // extract metadata
            const metadata = session.metadata || {};
            const userId = metadata.userId;
            const serviceId = metadata.serviceId;
            const bookingDate = metadata.bookingDate;
            const timeSlot = metadata.timeSlot;
            const totalAmount = Number(metadata.totalAmount) || (session.amount_total ? session.amount_total / 100 : 0);
            const addressIndex = Number(metadata.addressIndex || 0);
            // Construct bookingData like your previous createBooking expects
            const bookingData = {
                serviceId,
                bookingDate,
                timeSlot,
                totalAmount,
                addressIndex,
                // optionally include stripe payment id
                paymentInfo: {
                    stripeSessionId: session.id,
                    paymentIntentId: session.payment_intent?.toString() || null,
                },
            };
            // Use your existing bookingRepository.createBooking
            const result = await booking_repository_1.bookingRepository.createBooking(userId, bookingData);
            // After booking created, you may want to update booking.paymentStatus = 'paid'
            // bookingRepository.createBooking should support this or do another update:
            const bookingId = result.booking._id;
            await booking_repository_1.bookingRepository.updatePaymentStatus(bookingId, "paid", {
                paymentProvider: "stripe",
                paymentId: session.payment_intent?.toString() || session.id,
            });
            // If createBooking already handled sending emails/notifications, skip; otherwise handle here.
            console.log("Booking created via Stripe webhook:", result.booking._id);
        }
        catch (err) {
            console.error("Error creating booking from webhook:", err);
            // decide whether to retry; for now just log
        }
    }
    res.json({ received: true });
}
/**
 * Optional endpoint: confirm session and create booking if not yet created.
 * Accepts { sessionId } in body.
 * This is a fallback for sync flow after redirect.
 */
async function confirmCheckoutSession(req, res) {
    try {
        const { sessionId } = req.body;
        if (!sessionId)
            return res.status(400).json({ success: false, message: "Missing sessionId" });
        const session = await stripe.checkout.sessions.retrieve(sessionId);
        if (!session)
            return res.status(404).json({ success: false, message: "Session not found" });
        if (session.payment_status !== "paid" && session.status !== "complete") {
            return res.status(400).json({ success: false, message: "Payment not completed" });
        }
        // Extract metadata
        const metadata = session.metadata || {};
        // const userId = metadata.userId as string;
        // const serviceId = metadata.serviceId as string;
        // const bookingDate = metadata.bookingDate as string;
        // const timeSlot = metadata.timeSlot as string;
        // const totalAmount = Number(metadata.totalAmount) || (session.amount_total ? session.amount_total / 100 : 0);
        // const addressIndex = Number(metadata.addressIndex || 0);
        const userId = String(metadata.userId);
        const serviceId = String(metadata.serviceId);
        const bookingDate = new Date(String(metadata.bookingDate));
        const timeSlot = String(metadata.timeSlot);
        const totalAmount = Number(metadata.totalAmount);
        const addressIndex = Number(metadata.addressIndex);
        // Check if booking already exists (implement findByStripeSession or similar)
        const exists = await booking_repository_1.bookingRepository.findByStripeSession(sessionId);
        if (exists) {
            return res.status(200).json({ success: true, message: "Booking already created", data: exists });
        }
        const bookingData = {
            serviceId,
            bookingDate,
            timeSlot,
            totalAmount,
            addressIndex,
            paymentInfo: {
                stripeSessionId: session.id,
                paymentIntentId: session.payment_intent?.toString() || null,
            },
        };
        const result = await booking_repository_1.bookingRepository.createBooking(userId, bookingData);
        await booking_repository_1.bookingRepository.updatePaymentStatus(result.booking._id, "paid", {
            paymentProvider: "stripe",
            paymentId: session.payment_intent?.toString() || session.id,
        });
        return res.status(201).json({ success: true, message: "Booking created", data: result });
    }
    catch (err) {
        console.error("confirmCheckoutSession error:", err);
        return res.status(500).json({ success: false, message: err.message || "Server error" });
    }
}
