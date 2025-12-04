"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.NotificationModel = void 0;
const mongoose_1 = require("mongoose");
const NotificationSchema = new mongoose_1.Schema({
    title: String,
    message: String,
    bookingId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Booking" },
    forRole: { type: String, default: "admin" },
    technicianId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    read: { type: Boolean, default: false },
}, { timestamps: true });
exports.NotificationModel = (0, mongoose_1.model)("Notification", NotificationSchema);
