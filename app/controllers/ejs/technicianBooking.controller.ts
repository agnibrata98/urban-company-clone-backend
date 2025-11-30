import { Request, Response } from "express";
import { technicianBookingRepository } from "../../repositories/ejs/technicianBooking.repository";
import { sendUserStatusUpdateMail } from "../../helper/SendStatusUpdateMail";

class TechnicianBookingController {
  // Show assigned bookings list
  async getAssignedBookings(req: Request, res: Response) {
    try {
      const technician = (req as any).user;

      const bookings = await technicianBookingRepository.getAssignedBookings(
        technician.id
      );

      res.render("technician/assigned-bookings", {
        data: technician,
        bookings,
        success_msg: req.flash("success_msg"),
        error_msg: req.flash("error_msg")
      });
    } catch (error: any) {
      console.error("Error loading technician bookings:", error.message);
      res.render("error", { message: "Failed to load assigned tasks" });
    }
  }

  // Show details of a booking assigned to the technician
  async getBookingDetails(req: Request, res: Response) {
    try {
      const bookingId = req.params.id;
      const technician = (req as any).user;

      const booking = await technicianBookingRepository.getBookingDetails(
        bookingId,
        technician.id
      );

      if (!booking) {
        req.flash("error_msg", "Booking not found or not assigned to you");
        return res.redirect("/technician/bookings");
      }

      res.render("technician/booking-details", {
        data: technician,
        booking
      });
    } catch (error: any) {
      console.error("Error fetching booking details:", error.message);
      res.render("error", { message: "Failed to load booking details" });
    }
  }

  async updateBookingStatus(req: Request, res: Response) {
    try {
      const bookingId = req.params.id;
      const technician = (req as any).user;
      const { status } = req.body;

      const booking = await technicianBookingRepository.updateBookingStatus(
        bookingId,
        technician.id,
        status
      );

      // After update, send mail to customer
      await sendUserStatusUpdateMail({
        userEmail: (booking.userId as any).email,
        userName: (booking.userId as any).name,
        serviceName: (booking.serviceId as any).name,
        bookingId: booking._id.toString(),
        status,
        technicianName: technician.name
      });

      req.flash("success_msg", "Booking status updated successfully");
      res.redirect(`/technician/bookings/${bookingId}`);
    } catch (error: any) {
      console.error("Status update error:", error.message);
      req.flash("error_msg", "Failed to update booking status");
      res.redirect("back");
    }
  }
}

export const technicianBookingController = new TechnicianBookingController();
