
import mongoose from "mongoose";
import { UserModel } from "../../models/user.model";
import { BookingModel } from "../../models/booking.model";

class UserDashboardRepository {
  async getUserDashboardData(userId: string) {
    const objectId = new mongoose.Types.ObjectId(userId);

    // Fetch user profile
    const user = await UserModel.findById(objectId).select("-password");

    if (!user) throw new Error("User not found");

    // Booking Stats (aggregation)
    const bookingStats = await BookingModel.aggregate([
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
    const upcomingBookings = await BookingModel.find({
      userId: objectId,
      bookingDate: { $gte: new Date() },
      status: { $in: ["pending", "assigned", "in_progress"] },
    })
      .populate("serviceId", "name price")
      .populate("technicianId", "name profilePic")
      .populate("categoryId", "name")
      .sort({ bookingDate: 1 });

    // 🔹 FULL BOOKING HISTORY
    const allBookings = await BookingModel.find({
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

export const userDashboardRepository = new UserDashboardRepository();
