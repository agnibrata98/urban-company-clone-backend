import { Request, Response, NextFunction } from "express";
import { NotificationModel } from "../models/notification.model";

export const loadAdminNotifications = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const user = (req as any).user;
    if (!user || user.role !== "admin") {
      res.locals.navNotifications = [];
      res.locals.unreadCount = 0;
      return next();
    }

    const notifications = await NotificationModel.find({ forRole: "admin" })
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

//       console.log("🔍 Middleware running for user:", user?.role);
// console.log("🔍 Notifications loaded:", notifications.length);

    res.locals.navNotifications = notifications;
    res.locals.unreadCount = notifications.filter(n => !n.read).length;
    next();
  } catch (error: any) {
    console.error("❌ Error fetching notifications:", error.message);
    res.locals.navNotifications = [];
    res.locals.unreadCount = 0;
    next();
  }
};
