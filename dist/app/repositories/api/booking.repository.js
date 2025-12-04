"use strict";
// import { sendAdminNotification } from "../../helper/SendNotification";
// import { sendPendingBookingEmail } from "../../helper/SendPendingBookingMailToAdmin";
// import { sendTechnicianAssignedMail } from "../../helper/SendTechnicianAssignedMail";
// import { sendTechnicianNotification } from "../../helper/sendTechnicianNotificationForAssignedBooking";
// import { BookingModel } from "../../models/booking.model";
// import { ServiceModel } from "../../models/service.model";
// import { UserModel } from "../../models/user.model";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingRepository = void 0;
// // ✅ Helper to calculate distance between two lat/lng points
// // function calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
// //   const R = 6371; // Earth radius in km
// //   const dLat = ((lat2 - lat1) * Math.PI) / 180;
// //   const dLng = ((lng2 - lng1) * Math.PI) / 180;
// //   const a =
// //     Math.sin(dLat / 2) * Math.sin(dLat / 2) +
// //     Math.cos((lat1 * Math.PI) / 180) *
// //       Math.cos((lat2 * Math.PI) / 180) *
// //       Math.sin(dLng / 2) *
// //       Math.sin(dLng / 2);
// //   return R * (2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
// // }
// function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
//   const toRad = (value: number) => (value * Math.PI) / 180;
//   const R = 6371; // 🌍 Radius of Earth in KM
//   const dLat = toRad(lat2 - lat1);
//   const dLon = toRad(lon2 - lon1);
//   const a =
//     Math.sin(dLat / 2) * Math.sin(dLat / 2) +
//     Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
//     Math.sin(dLon / 2) * Math.sin(dLon / 2);
//   const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//   const distance = R * c; // ✅ Returns distance in KM
//   return distance;
// }
// class BookingRepository {
// //   async createBooking(userId: string, bookingData: any) {
// //     const user = await UserModel.findById(userId);
// //     if (!user) throw new Error("User not found");
// //     const address = user.addresses?.[bookingData.addressIndex];
// //     if (!address) throw new Error("Invalid address selection");
// //     // ✅ Get service and its category
// //     const service = await ServiceModel.findById(bookingData.serviceId);
// //     if (!service) throw new Error("Service not found");
// //     const categoryId = service.categoryId;
// //     // ✅ Find all available technicians
// //     const technicians = await UserModel.find({
// //       availability: true,
// //       "addresses.location.lat": { $exists: true },
// //       "addresses.location.lng": { $exists: true },
// //     });
// //     let nearestTech = null;
// //     let minDistance = Infinity;
// //     for (const tech of technicians) {
// //       if (!tech.addresses) continue;
// //       for (const addr of tech.addresses) {
// //         const distance = calculateDistance(
// //           address.location.lat,
// //           address.location.lng,
// //           addr.location.lat,
// //           addr.location.lng
// //         );
// //         if (distance < minDistance) {
// //           minDistance = distance;
// //           nearestTech = tech;
// //         }
// //       }
// //     }
// //     const assignedTechId = nearestTech ? nearestTech._id : null;
// //     const booking = await BookingModel.create({
// //       userId,
// //       technicianId: assignedTechId,
// //       serviceId: bookingData.serviceId,
// //       categoryId,
// //       bookingDate: bookingData.bookingDate,
// //       timeSlot: bookingData.timeSlot,
// //       totalAmount: bookingData.totalAmount,
// //       address,
// //       status: assignedTechId ? "assigned" : "pending",
// //       paymentStatus: "unpaid",
// //     });
// //     // ✅ Notify admin if no technician found
// //     if (!assignedTechId) {
// //       await sendAdminNotification({
// //         title: "New Pending Booking",
// //         message: `No nearby technician found for booking ${booking._id}. Please assign manually.`,
// //         bookingId: booking._id,
// //       });
// //     }
// //     // ✅ Send mail if no technician assigned
// //     if (!assignedTechId) {
// //       await sendPendingBookingEmail({
// //         bookingId: booking._id.toString(),
// //         userName: user.name,
// //         serviceName: service.name,
// //         bookingDate: booking.bookingDate.toDateString(),
// //         timeSlot: booking.timeSlot,
// //         totalAmount: booking.totalAmount,
// //         address: {
// //           label: address.label,
// //           address: address.address,
// //           city: address.city,
// //           pincode: address.pincode,
// //         },
// //       });
// //     }
// //     return {booking, assignedTechId, distance: minDistance};
// //   }
// async createBooking(userId: string, bookingData: any) {
//     const user = await UserModel.findById(userId);
//     if (!user) throw new Error("User not found");
//     const address = user.addresses?.[bookingData.addressIndex];
//     if (!address) throw new Error("Invalid address selection");
//     // ✅ Get service and category
//     const service = await ServiceModel.findById(bookingData.serviceId);
//     if (!service) throw new Error("Service not found");
//     const categoryId = service.categoryId;
//     // ✅ Find available technicians with valid locations
//     const technicians = await UserModel.find({
//         _id: { $ne: userId }, // 🚫 exclude the logged-in user
//       availability: true,
//       "addresses.location.lat": { $exists: true },
//       "addresses.location.lng": { $exists: true },
//     });
//     let nearestTech = null;
//     let minDistance = Infinity;
//     for (const tech of technicians) {
//       if (!tech.addresses) continue;
//       for (const addr of tech.addresses) {
//         const distance = calculateDistance(
//           address.location.lat,
//           address.location.lng,
//           addr.location.lat,
//           addr.location.lng
//         );
//         console.log(`Nearest technician distance: ${minDistance} km`);
//         if (distance < minDistance) {
//           minDistance = distance;
//           nearestTech = tech;
//         }
//       }
//     }
//     // ✅ Define max allowed distance (in km)
//     const MAX_DISTANCE_KM = 10;
//     let assignedTechId = null;
//     // Only assign technician if within acceptable distance
//     if (nearestTech && minDistance <= MAX_DISTANCE_KM) {
//       assignedTechId = nearestTech._id;
//     }
//     // ✅ Create booking
//     const booking = await BookingModel.create({
//       userId,
//       technicianId: assignedTechId,
//       serviceId: bookingData.serviceId,
//       categoryId,
//       bookingDate: bookingData.bookingDate,
//       timeSlot: bookingData.timeSlot,
//       totalAmount: bookingData.totalAmount,
//       address,
//       status: assignedTechId ? "assigned" : "pending",
//       paymentStatus: "unpaid",
//     });
//     // If technician assigned, send them mail + notification
//   if (assignedTechId && nearestTech) {
//     await sendTechnicianNotification({
//       title: "New Booking Assigned",
//       message: `You have been automatically assigned booking ${booking._id}.`,
//       bookingId: booking._id,
//       technicianId: nearestTech._id,
//     });
//     await sendTechnicianAssignedMail({
//       technicianEmail: nearestTech.email,
//       technicianName: nearestTech.name,
//       bookingId: booking._id.toString(),
//       userName: user.name,
//       serviceName: service.name,
//       bookingDate: booking.bookingDate.toDateString(),
//       timeSlot: booking.timeSlot,
//       totalAmount: booking.totalAmount,
//       address: {
//         label: address.label,
//         address: address.address,
//         city: address.city,
//         pincode: address.pincode,
//       },
//     });
//   }
//     // ✅ Notify and email admin if no technician assigned
//     if (!assignedTechId) {
//       await sendAdminNotification({
//         title: "New Pending Booking",
//         message: `No nearby technician found for booking ${booking._id}. Please assign manually.`,
//         bookingId: booking._id,
//       });
//       await sendPendingBookingEmail({
//         bookingId: booking._id.toString(),
//         userName: user.name,
//         serviceName: service.name,
//         bookingDate: booking.bookingDate.toDateString(),
//         timeSlot: booking.timeSlot,
//         totalAmount: booking.totalAmount,
//         address: {
//           label: address.label,
//           address: address.address,
//           city: address.city,
//           pincode: address.pincode,
//         },
//       });
//     }
//     return { booking, assignedTechId, distance: minDistance };
//   }
//     // ✅ Get all bookings by user
//   async getBookingsByUser(userId: string) {
//     const bookings = await BookingModel.find({ userId })
//       .populate("serviceId")
//       .populate("categoryId")
//       .sort({ createdAt: -1 });
//     return bookings;
//   }
//   // ✅ Get booking by ID
//   async getBookingById(bookingId: string) {
//     const booking = await BookingModel.findById(bookingId)
//       .populate("userId")
//       .populate("serviceId")
//       .populate("categoryId");
//     return booking;
//   }
//   async updatePaymentStatus(bookingId: string, status: string, paymentMeta: any) {
//   return await BookingModel.findByIdAndUpdate(bookingId, {
//     paymentStatus: status,
//     paymentInfo: paymentMeta
//   }, { new: true });
// }
// async findByStripeSession(sessionId: string) {
//   return await BookingModel.findOne({ "paymentInfo.stripeSessionId": sessionId });
// }
// }
// export const bookingRepository = new BookingRepository();
const SendNotification_1 = require("../../helper/SendNotification");
const SendPendingBookingMailToAdmin_1 = require("../../helper/SendPendingBookingMailToAdmin");
const SendTechnicianAssignedMail_1 = require("../../helper/SendTechnicianAssignedMail");
const sendTechnicianNotificationForAssignedBooking_1 = require("../../helper/sendTechnicianNotificationForAssignedBooking");
const booking_model_1 = require("../../models/booking.model");
const role_model_1 = require("../../models/role.model");
const service_model_1 = require("../../models/service.model");
const user_model_1 = require("../../models/user.model");
function calculateDistance(lat1, lon1, lat2, lon2) {
    const toRad = (value) => (value * Math.PI) / 180;
    const R = 6371;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}
class BookingRepository {
    // FINAL FIXED VERSION — booking is only created after Stripe confirms payment
    async createBooking(userId, bookingData) {
        const user = await user_model_1.UserModel.findById(String(userId));
        if (!user)
            throw new Error("User not found");
        // Set default addressIndex to 0 if undefined
        const addressIndex = bookingData.addressIndex ?? 0;
        // const address = user.addresses?.[bookingData.addressIndex];
        const address = user.addresses?.[addressIndex];
        if (!address) {
            throw new Error("Invalid address selection (index=" + addressIndex + ")");
        }
        const service = await service_model_1.ServiceModel.findById(String(bookingData.serviceId));
        if (!service)
            throw new Error("Service not found");
        const categoryId = service.categoryId;
        // ======================================================
        // 4️⃣ GET TECHNICIAN ROLE ID
        // ======================================================
        const technicianRole = await role_model_1.RoleModel.findOne({ name: "technician" });
        if (!technicianRole) {
            throw new Error("Technician role not found in database");
        }
        // ======================================================
        // 5️⃣ FIND AVAILABLE TECHNICIANS WITH VALID LOCATIONS
        // ======================================================
        const technicians = await user_model_1.UserModel.find({
            _id: { $ne: String(userId) },
            roleId: technicianRole._id,
            availability: true,
            "addresses.location.lat": { $exists: true },
            "addresses.location.lng": { $exists: true },
        });
        console.log("TECHNICIANS FOUND:", technicians.length);
        let nearestTech = null;
        let minDistance = Infinity;
        console.log("USER ADDRESS:", address.location);
        for (const tech of technicians) {
            if (!tech.addresses)
                continue;
            for (const addr of tech.addresses) {
                console.log("TECH:", tech.name, "ADDR:", addr.location);
                const distance = calculateDistance(address.location.lat, address.location.lng, addr.location.lat, addr.location.lng);
                console.log(`DISTANCE → User to ${tech.name}: ${distance} km`);
                if (distance < minDistance) {
                    minDistance = distance;
                    nearestTech = tech;
                }
            }
        }
        console.log("FINAL NEAREST DISTANCE:", minDistance);
        const MAX_DISTANCE_KM = 15;
        let assignedTechId = null;
        // ======================================================
        // 7️⃣ ASSIGN TECHNICIAN ONLY IF NEARBY
        // ======================================================
        if (nearestTech && minDistance <= MAX_DISTANCE_KM) {
            assignedTechId = nearestTech._id;
        }
        // ======================================================
        // 8️⃣ CREATE BOOKING (PAID)
        // ======================================================
        const booking = await booking_model_1.BookingModel.create({
            userId: user._id,
            technicianId: assignedTechId,
            serviceId: bookingData.serviceId,
            categoryId,
            bookingDate: bookingData.bookingDate,
            timeSlot: bookingData.timeSlot,
            totalAmount: bookingData.totalAmount,
            address,
            status: assignedTechId ? "assigned" : "pending",
            paymentStatus: "paid",
            paymentInfo: bookingData.paymentInfo,
        });
        if (assignedTechId && nearestTech) {
            await (0, sendTechnicianNotificationForAssignedBooking_1.sendTechnicianNotification)({
                title: "New Booking Assigned",
                message: `You have been assigned booking ${booking._id}.`,
                bookingId: booking._id,
                technicianId: nearestTech._id,
            });
            await (0, SendTechnicianAssignedMail_1.sendTechnicianAssignedMail)({
                technicianEmail: nearestTech.email,
                technicianName: nearestTech.name,
                bookingId: booking._id.toString(),
                userName: user.name,
                serviceName: service.name,
                bookingDate: booking.bookingDate.toDateString(),
                timeSlot: booking.timeSlot,
                totalAmount: booking.totalAmount,
                address: {
                    label: address.label,
                    address: address.address,
                    city: address.city,
                    pincode: address.pincode,
                },
            });
        }
        if (!assignedTechId) {
            await (0, SendNotification_1.sendAdminNotification)({
                title: "New Pending Booking",
                message: `No nearby technician found for booking ${booking._id}. Assign manually.`,
                bookingId: booking._id,
            });
            await (0, SendPendingBookingMailToAdmin_1.sendPendingBookingEmail)({
                bookingId: booking._id.toString(),
                userName: user.name,
                serviceName: service.name,
                bookingDate: booking.bookingDate.toDateString(),
                timeSlot: booking.timeSlot,
                totalAmount: booking.totalAmount,
                address: {
                    label: address.label,
                    address: address.address,
                    city: address.city,
                    pincode: address.pincode,
                },
            });
        }
        return { booking, assignedTechId, distance: minDistance };
    }
    // ✅ Get all bookings by user
    async getBookingsByUser(userId) {
        const bookings = await booking_model_1.BookingModel.find({ userId })
            .populate("serviceId")
            .populate("categoryId")
            .sort({ createdAt: -1 });
        return bookings;
    }
    // ✅ Get booking by ID
    async getBookingById(bookingId) {
        const booking = await booking_model_1.BookingModel.findById(bookingId)
            .populate("userId")
            .populate("serviceId")
            .populate("categoryId");
        return booking;
    }
    async updatePaymentStatus(bookingId, status, paymentMeta) {
        return await booking_model_1.BookingModel.findByIdAndUpdate(String(bookingId), { paymentStatus: status, paymentInfo: paymentMeta }, { new: true });
    }
    async findByStripeSession(sessionId) {
        return await booking_model_1.BookingModel.findOne({ "paymentInfo.stripeSessionId": sessionId });
    }
}
exports.bookingRepository = new BookingRepository();
