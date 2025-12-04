"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.loadNotifications = void 0;
const notification_model_1 = require("../models/notification.model");
const loadNotifications = async (req, res, next) => {
    try {
        const user = req.user;
        if (!user) {
            res.locals.navNotifications = [];
            res.locals.unreadCount = 0;
            return next();
        }
        let query = {};
        if (user.role === "admin")
            query.forRole = "admin";
        else if (user.role === "technician")
            query.technicianId = user.id;
        const notifications = await notification_model_1.NotificationModel.find(query)
            .sort({ createdAt: -1 })
            .limit(5)
            .lean();
        res.locals.navNotifications = notifications;
        res.locals.unreadCount = notifications.filter(n => !n.read).length;
        next();
    }
    catch (error) {
        console.error("❌ Error loading notifications:", error.message);
        res.locals.navNotifications = [];
        res.locals.unreadCount = 0;
        next();
    }
};
exports.loadNotifications = loadNotifications;
