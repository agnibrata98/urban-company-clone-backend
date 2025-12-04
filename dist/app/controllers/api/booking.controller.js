"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingController = void 0;
const booking_repository_1 = require("../../repositories/api/booking.repository");
const service_model_1 = require("../../models/service.model"); // ✅ Import your service model
class BookingController {
    // ✅ Create a new booking
    async createBooking(req, res) {
        try {
            const userId = req.user.id; // comes from auth middleware
            const { serviceId } = req.params; // ✅ From URL params
            const bookingData = { ...req.body, serviceId };
            // ✅ Automatically get categoryId from service
            const service = await service_model_1.ServiceModel.findById(serviceId);
            if (!service) {
                return res.status(404).json({
                    success: false,
                    message: "Service not found",
                });
            }
            // Add categoryId from service into bookingData
            bookingData.categoryId = service.categoryId;
            // ✅ Create booking using repository
            const booking = await booking_repository_1.bookingRepository.createBooking(userId, bookingData);
            res.status(201).json({
                success: true,
                message: "Booking created successfully",
                data: booking,
            });
        }
        catch (error) {
            console.error("Booking creation error:", error.message);
            res.status(400).json({
                success: false,
                message: error.message,
            });
        }
    }
    // ✅ Get all bookings for logged-in user
    async getUserBookings(req, res) {
        try {
            const userId = req.user.id;
            const bookings = await booking_repository_1.bookingRepository.getBookingsByUser(userId);
            res.status(200).json({
                success: true,
                data: bookings,
            });
        }
        catch (error) {
            res.status(400).json({
                success: false,
                message: error.message,
            });
        }
    }
    // ✅ Get booking by ID
    async getBookingById(req, res) {
        try {
            const bookingId = req.params.id;
            const booking = await booking_repository_1.bookingRepository.getBookingById(bookingId);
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
        }
        catch (error) {
            res.status(400).json({
                success: false,
                message: error.message,
            });
        }
    }
}
exports.bookingController = new BookingController();
