"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendTechnicianNotification = sendTechnicianNotification;
const notification_model_1 = require("../models/notification.model");
async function sendTechnicianNotification({ title, message, bookingId, technicianId, }) {
    await notification_model_1.NotificationModel.create({
        title,
        message,
        bookingId,
        forRole: "technician",
        technicianId,
        read: false,
    });
    console.log(`📢 Notification sent to technician: ${technicianId}`);
}
