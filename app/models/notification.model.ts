import { Schema, model } from "mongoose";

const NotificationSchema = new Schema(
  {
    title: String,
    message: String,
    bookingId: { type: Schema.Types.ObjectId, ref: "Booking" },
    forRole: { type: String, default: "admin" },
    technicianId: { type: Schema.Types.ObjectId, ref: "User" },
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

export const NotificationModel = model("Notification", NotificationSchema);
