// app/helper/SendTechnicianNotification.ts
import { Types } from "mongoose";
import { NotificationModel } from "../models/notification.model";

export async function sendTechnicianNotification({
  title,
  message,
  bookingId,
  technicianId,
}: {
  title: string;
  message: string;
  bookingId?: Types.ObjectId | string;
  technicianId: Types.ObjectId | string;
}) {
  await NotificationModel.create({
    title,
    message,
    bookingId,
    forRole: "technician",
    technicianId,
    read: false,
  });

  console.log(`📢 Notification sent to technician: ${technicianId}`);
}
