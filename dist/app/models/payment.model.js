"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentModel = exports.PaymentSchemaValidate = void 0;
const mongoose_1 = require("mongoose");
const joi_1 = __importDefault(require("joi"));
exports.PaymentSchemaValidate = joi_1.default.object({
    bookingId: joi_1.default.string()
        .required()
        .messages({
        "string.base": "Booking ID must be a string",
        "string.empty": "Booking ID is required",
        "any.required": "Booking ID is required",
    }),
    userId: joi_1.default.string()
        .required()
        .messages({
        "string.base": "User ID must be a string",
        "string.empty": "User ID is required",
        "any.required": "User ID is required",
    }),
    technicianId: joi_1.default.string()
        .optional()
        .allow(null, "")
        .messages({
        "string.base": "Technician ID must be a string",
    }),
    amount: joi_1.default.number()
        .positive()
        .required()
        .messages({
        "number.base": "Amount must be a number",
        "number.positive": "Amount must be greater than 0",
        "any.required": "Amount is required",
    }),
    paymentMethod: joi_1.default.string()
        .valid("razorpay", "stripe", "cash", "upi", "wallet")
        .required()
        .messages({
        "string.base": "Payment method must be a string",
        "any.only": "Payment method must be one of: razorpay, stripe, cash, upi, wallet",
        "any.required": "Payment method is required",
    }),
    paymentStatus: joi_1.default.string()
        .valid("pending", "success", "failed", "refunded")
        .default("pending")
        .messages({
        "any.only": "Payment status must be one of: pending, success, failed, refunded",
    }),
    transactionId: joi_1.default.string()
        .optional()
        .allow(null, "")
        .messages({
        "string.base": "Transaction ID must be a string",
    }),
});
const PaymentSchema = new mongoose_1.Schema({
    bookingId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Booking" },
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    technicianId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    amount: { type: Number, required: true },
    paymentMethod: String,
    paymentStatus: String,
    transactionId: String,
}, { timestamps: true });
const PaymentModel = (0, mongoose_1.model)("Payment", PaymentSchema);
exports.PaymentModel = PaymentModel;
