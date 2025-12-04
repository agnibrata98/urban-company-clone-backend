"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendAdminNotification = sendAdminNotification;
const notification_model_1 = require("../models/notification.model");
async function sendAdminNotification({ title, message, bookingId, }) {
    await notification_model_1.NotificationModel.create({
        title,
        message,
        bookingId,
        forRole: "admin",
        read: false,
    });
}
