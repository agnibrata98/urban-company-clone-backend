"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.BookingModel = exports.BookingSchemaValidate = void 0;
const mongoose_1 = require("mongoose");
const joi_1 = __importDefault(require("joi"));
// ✅ Address Schema (nested inside booking)
const AddressSchema = joi_1.default.object({
    label: joi_1.default.string().optional().messages({
        "string.base": "Address label must be a string"
    }),
    address: joi_1.default.string().required().messages({
        "string.base": "Address must be a string",
        "string.empty": "Address is required",
        "any.required": "Address is required"
    }),
    city: joi_1.default.string().required().messages({
        "string.base": "City must be a string",
        "string.empty": "City is required",
        "any.required": "City is required"
    }),
    pincode: joi_1.default.string().pattern(/^[0-9]{5,6}$/).required().messages({
        "string.pattern.base": "Pincode must be 5–6 digits",
        "any.required": "Pincode is required"
    }),
    location: joi_1.default.object({
        lat: joi_1.default.number().required().messages({
            "number.base": "Latitude must be a number",
            "any.required": "Latitude is required"
        }),
        lng: joi_1.default.number().required().messages({
            "number.base": "Longitude must be a number",
            "any.required": "Longitude is required"
        })
    }).required()
});
// ✅ Booking Schema Validation
exports.BookingSchemaValidate = joi_1.default.object({
    userId: joi_1.default.string().required().messages({
        "string.base": "User ID must be a string",
        "string.empty": "User ID is required",
        "any.required": "User ID is required"
    }),
    technicianId: joi_1.default.string().optional().allow(null, "").messages({
        "string.base": "Technician ID must be a string"
    }),
    serviceId: joi_1.default.string().required().messages({
        "string.base": "Service ID must be a string",
        "string.empty": "Service ID is required",
        "any.required": "Service ID is required"
    }),
    categoryId: joi_1.default.string().optional().allow(null, "").messages({
        "string.base": "Category ID must be a string"
    }),
    bookingDate: joi_1.default.date().required().messages({
        "date.base": "Booking date must be a valid date",
        "any.required": "Booking date is required"
    }),
    timeSlot: joi_1.default.string().required().messages({
        "string.base": "Time slot must be a string",
        "string.empty": "Time slot is required",
        "any.required": "Time slot is required"
    }),
    address: AddressSchema.required().messages({
        "object.base": "Address must be a valid object"
    }),
    status: joi_1.default.string()
        .valid("pending", "assigned", "in_progress", "completed", "cancelled")
        .default("pending")
        .messages({
        "any.only": "Status must be one of: pending, assigned, in_progress, completed, or cancelled"
    }),
    paymentStatus: joi_1.default.string()
        .valid("unpaid", "paid", "failed", "refunded")
        .default("unpaid")
        .messages({
        "any.only": "Payment status must be one of: unpaid, paid, failed, refunded"
    }),
    totalAmount: joi_1.default.number().positive().required().messages({
        "number.base": "Total amount must be a number",
        "number.positive": "Total amount must be positive",
        "any.required": "Total amount is required"
    }),
    chatId: joi_1.default.string().optional().allow(null, "").messages({
        "string.base": "Chat ID must be a string"
    })
});
const BookingSchema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    technicianId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    serviceId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Service", required: true },
    categoryId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Category" },
    bookingDate: { type: Date, required: true },
    timeSlot: { type: String, required: true },
    address: { type: Object },
    status: {
        type: String,
        enum: ["pending", "assigned", "in_progress", "completed", "cancelled"],
        default: "pending"
    },
    paymentStatus: {
        type: String,
        enum: ["unpaid", "paid", "failed", "refunded"],
        default: "unpaid"
    },
    totalAmount: { type: Number, required: true },
    chatId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Chat" },
    paymentInfo: {
        stripeSessionId: { type: String },
        paymentIntentId: { type: String },
        paymentProvider: { type: String }
    }
}, { timestamps: true });
const BookingModel = (0, mongoose_1.model)("Booking", BookingSchema);
exports.BookingModel = BookingModel;
