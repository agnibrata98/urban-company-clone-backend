import { Types } from "mongoose";
import { NotificationModel } from "../models/notification.model";

export async function sendAdminNotification({
  title,
  message,
  bookingId,
}: {
  title: string;
  message: string;
  bookingId?: Types.ObjectId | string;
}) {
  await NotificationModel.create({
    title,
    message,
    bookingId,
    forRole: "admin",
    read: false,
  });
}
