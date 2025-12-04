"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.stripeRouter = void 0;
const express_1 = __importDefault(require("express"));
const stripe_controller_1 = require("../../controllers/api/stripe.controller");
const VerifyUserRoleToken_1 = require("../../middleware/VerifyUserRoleToken");
const stripeRouter = express_1.default.Router();
exports.stripeRouter = stripeRouter;
/**
 * @swagger
 * tags:
 *   name: Payments
 *   description: Stripe payment processing APIs
 */
/**
 * @swagger
 * /stripe/{serviceId}/create-checkout-session:
 *   post:
 *     summary: Create a Stripe checkout session for a service
 *     tags: [Payments]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: serviceId
 *         required: true
 *         schema:
 *           type: string
 *           example: "69253f8686726605e353ff07"
 *         description: Service ID for which payment is being initiated
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Additional optional fields you may send
 *             properties:
 *               addressId:
 *                 type: string
 *                 example: "675cbf498735b632ff093bc1"
 *               couponCode:
 *                 type: string
 *                 example: "WELCOME50"
 *     responses:
 *       200:
 *         description: Checkout session created successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 sessionId:
 *                   type: string
 *                   example: "cs_test_a1b2c3d4"
 *                 url:
 *                   type: string
 *                   example: "https://checkout.stripe.com/pay/cs_test_1234567890"
 *       401:
 *         description: Unauthorized — Token missing or invalid
 *       404:
 *         description: Service not found
 *       500:
 *         description: Stripe error
 */
// Create session (user must be authenticated)
stripeRouter.post("/:serviceId/create-checkout-session", (0, VerifyUserRoleToken_1.verifyUserRoleToken)('user'), stripe_controller_1.createCheckoutSession);
/**
 * @swagger
 * /stripe/confirm:
 *   post:
 *     summary: Confirm Stripe checkout session after successful payment
 *     tags: [Payments]
 *     description: Confirms the checkout session and marks the booking as paid.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - sessionId
 *             properties:
 *               sessionId:
 *                 type: string
 *                 example: "cs_test_1234567890"
 *     responses:
 *       200:
 *         description: Payment confirmed successfully
 *       400:
 *         description: Invalid or missing session ID
 *       404:
 *         description: Session not found
 */
// Fallback confirm (no auth required if we rely on session metadata, but you can protect it)
stripeRouter.post("/confirm", 
// verifyUserRoleToken('user'), 
stripe_controller_1.confirmCheckoutSession);
/**
 * @swagger
 * /stripe/webhook:
 *   post:
 *     summary: Stripe webhook endpoint
 *     tags: [Payments]
 *     description: |
 *       Stripe sends events to this endpoint.
 *       ⚠️ **Important:** This must use `express.raw({ type: 'application/json' })`.
 *       Never protect this route with authentication.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             description: Stripe webhook event body
 *     responses:
 *       200:
 *         description: Event processed successfully
 *       400:
 *         description: Invalid webhook signature
 */
// Webhook — raw body required; mount this route before body parsers or use express.raw for this route.
stripeRouter.post("/webhook", stripe_controller_1.handleStripeWebhook);
