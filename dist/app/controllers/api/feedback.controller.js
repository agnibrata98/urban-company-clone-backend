"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.feedbackController = void 0;
const feedback_repository_1 = require("../../repositories/api/feedback.repository");
const booking_model_1 = require("../../models/booking.model");
class FeedbackController {
    async submitFeedback(req, res) {
        try {
            const { bookingId } = req.params;
            const userId = req.user.id;
            const { rating, comment } = req.body;
            // 1️⃣ Find booking
            const booking = await booking_model_1.BookingModel.findById(bookingId);
            if (!booking) {
                return res.status(404).json({
                    success: false,
                    message: "Booking not found",
                });
            }
            // 2️⃣ Extract technicianId automatically
            const technicianId = booking.technicianId;
            if (!technicianId) {
                return res.status(400).json({
                    success: false,
                    message: "Technician not assigned yet",
                });
            }
            const feedback = await feedback_repository_1.feedbackRepository.createFeedback({
                bookingId,
                userId,
                technicianId,
                rating,
                comment,
            });
            return res.status(201).json({
                success: true,
                message: "Feedback submitted successfully",
                data: feedback,
            });
        }
        catch (error) {
            console.error("Feedback error:", error);
            res.status(400).json({
                success: false,
                message: error.message,
            });
        }
    }
}
exports.feedbackController = new FeedbackController();
