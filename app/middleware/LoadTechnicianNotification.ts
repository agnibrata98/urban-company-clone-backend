// app/middleware/LoadNotifications.ts
import { Request, Response, NextFunction } from "express";
import { NotificationModel } from "../models/notification.model";

export const loadNotifications = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const user = (req as any).user;
    if (!user) {
      res.locals.navNotifications = [];
      res.locals.unreadCount = 0;
      return next();
    }

    let query: any = {};
    if (user.role === "admin") query.forRole = "admin";
    else if (user.role === "technician") query.technicianId = user.id;

    const notifications = await NotificationModel.find(query)
      .sort({ createdAt: -1 })
      .limit(5)
      .lean();

    res.locals.navNotifications = notifications;
    res.locals.unreadCount = notifications.filter(n => !n.read).length;
    next();
  } catch (error: any) {
    console.error("❌ Error loading notifications:", error.message);
    res.locals.navNotifications = [];
    res.locals.unreadCount = 0;
    next();
  }
};
