"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userDashboardRepository = void 0;
const mongoose_1 = __importDefault(require("mongoose"));
const user_model_1 = require("../../models/user.model");
const booking_model_1 = require("../../models/booking.model");
class UserDashboardRepository {
    async getUserDashboardData(userId) {
        const objectId = new mongoose_1.default.Types.ObjectId(userId);
        // Fetch user profile
        const user = await user_model_1.UserModel.findById(objectId).select("-password");
        if (!user)
            throw new Error("User not found");
        // Booking Stats (aggregation)
        const bookingStats = await booking_model_1.BookingModel.aggregate([
            { $match: { userId: objectId } },
            {
                $group: {
                    _id: null,
                    totalBookings: { $sum: 1 },
                    completed: { $sum: { $cond: [{ $eq: ["$status", "completed"] }, 1, 0] } },
                    cancelled: { $sum: { $cond: [{ $eq: ["$status", "cancelled"] }, 1, 0] } },
                    pending: { $sum: { $cond: [{ $eq: ["$status", "pending"] }, 1, 0] } },
                    totalSpend: { $sum: "$totalAmount" },
                },
            },
        ]);
        const stats = bookingStats[0] || {
            totalBookings: 0,
            completed: 0,
            cancelled: 0,
            pending: 0,
            totalSpend: 0,
        };
        // 🔹 Upcoming bookings (future dates)
        const upcomingBookings = await booking_model_1.BookingModel.find({
            userId: objectId,
            bookingDate: { $gte: new Date() },
            status: { $in: ["pending", "assigned", "in_progress"] },
        })
            .populate("serviceId", "name price")
            .populate("technicianId", "name profilePic")
            .populate("categoryId", "name")
            .sort({ bookingDate: 1 });
        // 🔹 FULL BOOKING HISTORY
        const allBookings = await booking_model_1.BookingModel.find({
            userId: objectId,
        })
            .populate("serviceId", "name price description")
            .populate("technicianId", "name profilePic")
            .populate("categoryId", "name")
            .sort({ createdAt: -1 });
        return {
            user,
            stats,
            upcomingBookings,
            allBookings, // 👈 Added full bookings
        };
    }
}
exports.userDashboardRepository = new UserDashboardRepository();
