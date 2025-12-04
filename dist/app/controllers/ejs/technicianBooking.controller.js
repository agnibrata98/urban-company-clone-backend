"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.technicianBookingController = void 0;
const technicianBooking_repository_1 = require("../../repositories/ejs/technicianBooking.repository");
const SendStatusUpdateMail_1 = require("../../helper/SendStatusUpdateMail");
class TechnicianBookingController {
    // Show assigned bookings list
    async getAssignedBookings(req, res) {
        try {
            const technician = req.user;
            const bookings = await technicianBooking_repository_1.technicianBookingRepository.getAssignedBookings(technician.id);
            res.render("technician/assigned-bookings", {
                data: technician,
                bookings,
                success_msg: req.flash("success_msg"),
                error_msg: req.flash("error_msg")
            });
        }
        catch (error) {
            console.error("Error loading technician bookings:", error.message);
            res.render("error", { message: "Failed to load assigned tasks" });
        }
    }
    // Show details of a booking assigned to the technician
    async getBookingDetails(req, res) {
        try {
            const bookingId = req.params.id;
            const technician = req.user;
            const booking = await technicianBooking_repository_1.technicianBookingRepository.getBookingDetails(bookingId, technician.id);
            if (!booking) {
                req.flash("error_msg", "Booking not found or not assigned to you");
                return res.redirect("/technician/bookings");
            }
            res.render("technician/booking-details", {
                data: technician,
                booking
            });
        }
        catch (error) {
            console.error("Error fetching booking details:", error.message);
            res.render("error", { message: "Failed to load booking details" });
        }
    }
    async updateBookingStatus(req, res) {
        try {
            const bookingId = req.params.id;
            const technician = req.user;
            const { status } = req.body;
            const booking = await technicianBooking_repository_1.technicianBookingRepository.updateBookingStatus(bookingId, technician.id, status);
            // After update, send mail to customer
            await (0, SendStatusUpdateMail_1.sendUserStatusUpdateMail)({
                userEmail: booking.userId.email,
                userName: booking.userId.name,
                serviceName: booking.serviceId.name,
                bookingId: booking._id.toString(),
                status,
                technicianName: technician.name
            });
            req.flash("success_msg", "Booking status updated successfully");
            res.redirect(`/technician/bookings/${bookingId}`);
        }
        catch (error) {
            console.error("Status update error:", error.message);
            req.flash("error_msg", "Failed to update booking status");
            res.redirect("back");
        }
    }
}
exports.technicianBookingController = new TechnicianBookingController();
