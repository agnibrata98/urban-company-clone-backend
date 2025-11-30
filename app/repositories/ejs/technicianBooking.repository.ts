import { BookingModel } from "../../models/booking.model";

class TechnicianBookingRepository {
  // Get all bookings assigned to a technician
  async getAssignedBookings(technicianId: string) {
    return await BookingModel.find({
      technicianId
    })
      .populate("userId")
      .populate("serviceId")
      .sort({ createdAt: -1 })
      .lean();
  }

  // Optional: get single booking details
  async getBookingDetails(bookingId: string, technicianId: string) {
    return await BookingModel.findOne({
      _id: bookingId,
      technicianId
    })
      .populate("userId")
      .populate("serviceId")
      .lean();
  }

  async updateBookingStatus(
    bookingId: string,
    technicianId: string,
    status: "assigned" | "in_progress" | "completed" | "cancelled"
  ) {
    const booking = await BookingModel.findOne({
      _id: bookingId,
      technicianId
    })
      .populate("userId serviceId")
      .lean();

    if (!booking)
      throw new Error("Booking not found or not assigned to this technician");

    // Update booking
    await BookingModel.findByIdAndUpdate(bookingId, { status });

    return booking;
  }
}

export const technicianBookingRepository = new TechnicianBookingRepository();
