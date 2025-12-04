"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.technicianBookingRepository = void 0;
const booking_model_1 = require("../../models/booking.model");
class TechnicianBookingRepository {
    // Get all bookings assigned to a technician
    async getAssignedBookings(technicianId) {
        return await booking_model_1.BookingModel.find({
            technicianId
        })
            .populate("userId")
            .populate("serviceId")
            .sort({ createdAt: -1 })
            .lean();
    }
    // Optional: get single booking details
    async getBookingDetails(bookingId, technicianId) {
        return await booking_model_1.BookingModel.findOne({
            _id: bookingId,
            technicianId
        })
            .populate("userId")
            .populate("serviceId")
            .lean();
    }
    async updateBookingStatus(bookingId, technicianId, status) {
        const booking = await booking_model_1.BookingModel.findOne({
            _id: bookingId,
            technicianId
        })
            .populate("userId serviceId")
            .lean();
        if (!booking)
            throw new Error("Booking not found or not assigned to this technician");
        // Update booking
        await booking_model_1.BookingModel.findByIdAndUpdate(bookingId, { status });
        return booking;
    }
}
exports.technicianBookingRepository = new TechnicianBookingRepository();
