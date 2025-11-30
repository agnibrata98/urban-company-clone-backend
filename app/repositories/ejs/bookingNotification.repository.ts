import { NotificationModel } from "../../models/notification.model";

class NotificationRepository {
  async getAdminNotifications() {
    const notifications = await NotificationModel.find({ forRole: "admin" })
      .sort({ createdAt: -1 })
      .lean(); // faster & EJS-friendly
    return notifications;
  }
}

export const notificationRepository = new NotificationRepository();
