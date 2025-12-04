"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingEjsController = void 0;
const bookingEjs_repository_1 = require("../../repositories/ejs/bookingEjs.repository");
class BookingEjsController {
    // 🟢 View booking details (and show assign UI)
    async getBookingDetails(req, res) {
        try {
            const bookingId = req.params.id;
            const booking = await bookingEjs_repository_1.bookingEjsRepository.getBookingById(bookingId);
            const technicians = await bookingEjs_repository_1.bookingEjsRepository.getAvailableTechnicians();
            const loggedInUser = req.user;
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
        }
        catch (error) {
            console.error("Error loading booking:", error.message);
            res.render("error", { message: "Failed to load booking details" });
        }
    }
    // 🟢 Assign technician
    async assignTechnician(req, res) {
        try {
            const bookingId = req.params.id;
            const technicianId = req.body.technicianId;
            await bookingEjs_repository_1.bookingEjsRepository.assignTechnician(bookingId, technicianId);
            req.flash("success_assign_technician", "Technician assigned successfully!");
            res.redirect(`/admin/bookings/${bookingId}`);
        }
        catch (error) {
            console.error("Error assigning technician:", error.message);
            req.flash("error_assign_technician", "Failed to assign technician");
            res.redirect(`/admin/bookings/${req.params.id}`);
        }
    }
}
exports.bookingEjsController = new BookingEjsController();
