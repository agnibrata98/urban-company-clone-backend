import { FeedbackModel } from "../../models/feedback.model";


class FeedbackRepository {
  async createFeedback(data: any) {
    return await FeedbackModel.create(data);
  }

  async getFeedbackByBooking(bookingId: string) {
    return await FeedbackModel.findOne({ bookingId }).lean();
  }
}

export const feedbackRepository = new FeedbackRepository();
