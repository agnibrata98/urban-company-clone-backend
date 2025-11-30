// app/controllers/ejs/booking.controller.ts
import { Request, Response } from "express";
import { userManagementRepository } from "../../repositories/ejs/userManagement.repository";
import { bookingEjsRepository } from "../../repositories/ejs/bookingEjs.repository";

class BookingEjsController {
  // 🟢 View booking details (and show assign UI)
  async getBookingDetails(req: Request, res: Response) {
    try {
      const bookingId = req.params.id;
      const booking = await bookingEjsRepository.getBookingById(bookingId);
      const technicians = await bookingEjsRepository.getAvailableTechnicians();
      const loggedInUser = (req.user as any)

      if (!booking) {
        req.flash("error_view_booking", "Booking not found");
        return res.redirect("/admin/bookings");
      }

      res.render("admin/booking-details", {
        booking,
        technicians,
        data: loggedInUser,
        success_msg: req.flash("success_assign_technician"),
        error_msg: req.flash("error_assign_technician"),
      });
    } catch (error: any) {
      console.error("Error loading booking:", error.message);
      res.render("error", { message: "Failed to load booking details" });
    }
  }

  // 🟢 Assign technician
  async assignTechnician(req: Request, res: Response) {
    try {
      const bookingId = req.params.id;
      const technicianId = req.body.technicianId;

      await bookingEjsRepository.assignTechnician(bookingId, technicianId);

      req.flash("success_assign_technician", "Technician assigned successfully!");
      res.redirect(`/admin/bookings/${bookingId}`);
    } catch (error: any) {
      console.error("Error assigning technician:", error.message);
      req.flash("error_assign_technician", "Failed to assign technician");
      res.redirect(`/admin/bookings/${req.params.id}`);
    }
  }
}

export const bookingEjsController = new BookingEjsController();
