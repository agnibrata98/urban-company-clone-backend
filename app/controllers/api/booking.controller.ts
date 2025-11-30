import { Request, Response } from "express";
import { bookingRepository } from "../../repositories/api/booking.repository";
import { ServiceModel } from "../../models/service.model"; // ✅ Import your service model

class BookingController {
  // ✅ Create a new booking
  async createBooking(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id; // comes from auth middleware
      const { serviceId } = req.params; // ✅ From URL params
      const bookingData = { ...req.body, serviceId };

      // ✅ Automatically get categoryId from service
      const service = await ServiceModel.findById(serviceId);
      if (!service) {
        return res.status(404).json({
          success: false,
          message: "Service not found",
        });
      }

      // Add categoryId from service into bookingData
      bookingData.categoryId = service.categoryId;

      // ✅ Create booking using repository
      const booking = await bookingRepository.createBooking(userId, bookingData);

      res.status(201).json({
        success: true,
        message: "Booking created successfully",
        data: booking,
      });
    } catch (error: any) {
      console.error("Booking creation error:", error.message);
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ✅ Get all bookings for logged-in user
  async getUserBookings(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const bookings = await bookingRepository.getBookingsByUser(userId);

      res.status(200).json({
        success: true,
        data: bookings,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }

  // ✅ Get booking by ID
  async getBookingById(req: Request, res: Response) {
    try {
      const bookingId = req.params.id;
      const booking = await bookingRepository.getBookingById(bookingId);

      if (!booking) {
        return res.status(404).json({
          success: false,
          message: "Booking not found",
        });
      }

      res.status(200).json({
        success: true,
        data: booking,
      });
    } catch (error: any) {
      res.status(400).json({
        success: false,
        message: error.message,
      });
    }
  }
}

export const bookingController = new BookingController();
