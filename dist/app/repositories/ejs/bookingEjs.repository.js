"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingEjsRepository = void 0;
// app/repositories/ejs/booking.repository.ts
const SendTechnicianAssignedMail_1 = require("../../helper/SendTechnicianAssignedMail");
const sendTechnicianNotificationForAssignedBooking_1 = require("../../helper/sendTechnicianNotificationForAssignedBooking");
const booking_model_1 = require("../../models/booking.model");
const role_model_1 = require("../../models/role.model");
const user_model_1 = require("../../models/user.model");
class BookingEjsRepository {
    // 🟢 Get booking by ID (with user + service details)
    async getBookingById(bookingId) {
        return await booking_model_1.BookingModel.findById(bookingId)
            .populate("userId")
            .populate("serviceId")
            .populate("categoryId")
            .populate("technicianId")
            .lean();
    }
    // 🟢 Get all available technicians
    async getAvailableTechnicians() {
        const technicianRole = await role_model_1.RoleModel.findOne({ name: "technician" });
        if (!technicianRole)
            return [];
        return await user_model_1.UserModel.find({
            availability: true,
            verified: true,
            roleId: technicianRole._id
        })
            .populate("roleId")
            .lean();
    }
    // 🟢 Assign technician to booking
    //   async assignTechnician(bookingId: string, technicianId: string) {
    //     const booking = await BookingModel.findById(bookingId).populate(
    //       "userId serviceId"
    //     );
    //     if (!booking) throw new Error("Booking not found");
    //     booking.technicianId = technicianId;
    //     booking.status = "assigned";
    //     await booking.save();
    //     const technician = await UserModel.findById(technicianId);
    //     if (technician) {
    //       // ✅ Send technician notification
    //       await sendTechnicianNotification({
    //         title: "New Booking Assigned",
    //         message: `Admin has assigned booking ${booking._id} to you.`,
    //         bookingId: booking._id,
    //         technicianId: technician._id
    //       });
    //       // ✅ Send mail to technician
    //       await sendTechnicianAssignedMail({
    //         technicianEmail: technician.email,
    //         technicianName: technician.name,
    //         bookingId: booking._id.toString(),
    //         userName: (booking.userId as any).name,
    //         serviceName: (booking.serviceId as any).name,
    //         bookingDate: booking.bookingDate.toDateString(),
    //         timeSlot: booking.timeSlot,
    //         totalAmount: booking.totalAmount,
    //         address: {
    //           label: booking.address.label,
    //           address: booking.address.address,
    //           city: booking.address.city,
    //           pincode: booking.address.pincode
    //         }
    //       });
    //       return booking;
    //     }
    //   }
    async assignTechnician(bookingId, technicianId) {
        const booking = await booking_model_1.BookingModel.findById(bookingId)
            .populate("userId serviceId")
            .lean(); // ✅ Converts to plain JS object for cleaner access
        if (!booking)
            throw new Error("Booking not found");
        // ✅ Update booking in DB
        await booking_model_1.BookingModel.findByIdAndUpdate(bookingId, {
            technicianId,
            status: "assigned",
        });
        const technician = await user_model_1.UserModel.findById(technicianId);
        if (!technician)
            throw new Error("Technician not found");
        // ✅ Type the address properly
        const address = booking.address;
        // ✅ Send technician notification
        await (0, sendTechnicianNotificationForAssignedBooking_1.sendTechnicianNotification)({
            title: "New Booking Assigned",
            message: `Admin has assigned booking ${booking._id} to you.`,
            bookingId: booking._id,
            technicianId: technician._id,
        });
        // ✅ Send mail to technician
        await (0, SendTechnicianAssignedMail_1.sendTechnicianAssignedMail)({
            technicianEmail: technician.email,
            technicianName: technician.name,
            bookingId: booking._id.toString(),
            userName: booking.userId.name,
            serviceName: booking.serviceId.name,
            bookingDate: booking.bookingDate
                ? new Date(booking.bookingDate).toDateString()
                : "N/A",
            timeSlot: booking.timeSlot,
            totalAmount: booking.totalAmount,
            address: {
                label: address.label,
                address: address.address,
                city: address.city,
                pincode: address.pincode,
            },
        });
        return booking;
    }
}
exports.bookingEjsRepository = new BookingEjsRepository();
