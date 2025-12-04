"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadAdminNotifications = void 0;
const notification_model_1 = require("../models/notification.model");
const loadAdminNotifications = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user || user.role !== "admin") {
            res.locals.navNotifications = [];
            res.locals.unreadCount = 0;
            return next();
        }
        const notifications = await notification_model_1.NotificationModel.find({ forRole: "admin" })
            .sort({ createdAt: -1 })
            .limit(5)
            .lean();
        //       console.log("🔍 Middleware running for user:", user?.role);
        // console.log("🔍 Notifications loaded:", notifications.length);
        res.locals.navNotifications = notifications;
        res.locals.unreadCount = notifications.filter(n => !n.read).length;
        next();
    }
    catch (error) {
        console.error("❌ Error fetching notifications:", error.message);
        res.locals.navNotifications = [];
        res.locals.unreadCount = 0;
        next();
    }
};
exports.loadAdminNotifications = loadAdminNotifications;
