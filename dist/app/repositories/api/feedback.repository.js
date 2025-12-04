"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.feedbackRepository = void 0;
const feedback_model_1 = require("../../models/feedback.model");
class FeedbackRepository {
    async createFeedback(data) {
        return await feedback_model_1.FeedbackModel.create(data);
    }
    async getFeedbackByBooking(bookingId) {
        return await feedback_model_1.FeedbackModel.findOne({ bookingId }).lean();
    }
}
exports.feedbackRepository = new FeedbackRepository();
