import { Request, Response } from "express";
import { feedbackRepository } from "../../repositories/api/feedback.repository";
import { BookingModel } from "../../models/booking.model";

class FeedbackController {
  async submitFeedback(req: Request, res: Response) {
    try {
      const { bookingId } = req.params;
      const userId = (req as any).user.id;
      const { rating, comment } = req.body;

      // 1️⃣ Find booking
      const booking = await BookingModel.findById(bookingId);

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


      const feedback = await feedbackRepository.createFeedback({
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
    } catch (error: any) {
      console.error("Feedback error:", error);
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }
}

export const feedbackController = new FeedbackController();
