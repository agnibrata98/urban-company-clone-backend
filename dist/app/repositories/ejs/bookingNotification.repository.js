"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.notificationRepository = void 0;
const notification_model_1 = require("../../models/notification.model");
class NotificationRepository {
    async getAdminNotifications() {
        const notifications = await notification_model_1.NotificationModel.find({ forRole: "admin" })
            .sort({ createdAt: -1 })
            .lean(); // faster & EJS-friendly
        return notifications;
    }
}
exports.notificationRepository = new NotificationRepository();
