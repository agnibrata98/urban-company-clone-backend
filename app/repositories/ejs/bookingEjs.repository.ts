// app/repositories/ejs/booking.repository.ts
import { sendTechnicianAssignedMail } from "../../helper/SendTechnicianAssignedMail";
import { sendTechnicianNotification } from "../../helper/sendTechnicianNotificationForAssignedBooking";
import { BookingModel } from "../../models/booking.model";
import { RoleModel } from "../../models/role.model";
import { UserModel } from "../../models/user.model";

class BookingEjsRepository {
  // 🟢 Get booking by ID (with user + service details)
  async getBookingById(bookingId: string) {
    return await BookingModel.findById(bookingId)
      .populate("userId")
      .populate("serviceId")
      .populate("categoryId")
      .populate("technicianId")
      .lean();
  }

  // 🟢 Get all available technicians
  async getAvailableTechnicians() {
    const technicianRole = await RoleModel.findOne({ name: "technician" });
    if (!technicianRole) return [];
    return await UserModel.find({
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

async assignTechnician(bookingId: string, technicianId: string) {
    const booking = await BookingModel.findById(bookingId)
      .populate("userId serviceId")
      .lean(); // ✅ Converts to plain JS object for cleaner access

    if (!booking) throw new Error("Booking not found");

    // ✅ Update booking in DB
    await BookingModel.findByIdAndUpdate(bookingId, {
      technicianId,
      status: "assigned",
    });

    const technician = await UserModel.findById(technicianId);
    if (!technician) throw new Error("Technician not found");

    // ✅ Type the address properly
    const address = booking.address as {
      label: string;
      address: string;
      city: string;
      pincode: string;
    };

    // ✅ Send technician notification
    await sendTechnicianNotification({
      title: "New Booking Assigned",
      message: `Admin has assigned booking ${booking._id} to you.`,
      bookingId: booking._id,
      technicianId: technician._id,
    });

    // ✅ Send mail to technician
    await sendTechnicianAssignedMail({
      technicianEmail: technician.email,
      technicianName: technician.name,
      bookingId: booking._id.toString(),
      userName: (booking.userId as any).name,
      serviceName: (booking.serviceId as any).name,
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

export const bookingEjsRepository = new BookingEjsRepository();
