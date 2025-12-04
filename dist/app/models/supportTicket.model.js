"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SupportTicketModel = exports.SupportTicketSchemaValidate = void 0;
const mongoose_1 = require("mongoose");
const joi_1 = __importDefault(require("joi"));
// ✅ Nested Message Schema
const MessageSchema = joi_1.default.object({
    senderId: joi_1.default.string()
        .required()
        .messages({
        "string.base": "Sender ID must be a string",
        "string.empty": "Sender ID is required",
        "any.required": "Sender ID is required",
    }),
    message: joi_1.default.string()
        .required()
        .max(500)
        .messages({
        "string.base": "Message must be a string",
        "string.empty": "Message is required",
        "string.max": "Message cannot exceed 500 characters",
        "any.required": "Message is required",
    }),
    createdAt: joi_1.default.date()
        .default(() => new Date())
        .messages({
        "date.base": "CreatedAt must be a valid date",
    }),
});
// ✅ Main Support Ticket Schema Validation
exports.SupportTicketSchemaValidate = joi_1.default.object({
    userId: joi_1.default.string()
        .required()
        .messages({
        "string.base": "User ID must be a string",
        "string.empty": "User ID is required",
        "any.required": "User ID is required",
    }),
    bookingId: joi_1.default.string()
        .required()
        .messages({
        "string.base": "Booking ID must be a string",
        "string.empty": "Booking ID is required",
        "any.required": "Booking ID is required",
    }),
    issue: joi_1.default.string()
        .required()
        .min(5)
        .max(300)
        .messages({
        "string.base": "Issue must be a string",
        "string.empty": "Issue is required",
        "string.min": "Issue must be at least 5 characters long",
        "string.max": "Issue cannot exceed 300 characters",
        "any.required": "Issue is required",
    }),
    status: joi_1.default.string()
        .valid("open", "in_progress", "resolved")
        .default("open")
        .messages({
        "any.only": "Status must be one of: open, in_progress, or resolved",
    }),
    assignedTo: joi_1.default.string()
        .optional()
        .allow(null, "")
        .messages({
        "string.base": "AssignedTo must be a string",
    }),
    messages: joi_1.default.array()
        .items(MessageSchema)
        .optional()
        .default([])
        .messages({
        "array.base": "Messages must be an array of message objects",
    }),
});
const SupportTicketSchema = new mongoose_1.Schema({
    userId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
    bookingId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Booking", required: true },
    issue: { type: String, required: true },
    status: { type: String, enum: ["open", "in_progress", "resolved"], default: "open" },
    assignedTo: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
    messages: [
        {
            senderId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
            message: String,
            createdAt: { type: Date, default: Date.now },
        },
    ],
}, { timestamps: true });
const SupportTicketModel = (0, mongoose_1.model)("SupportTicket", SupportTicketSchema);
exports.SupportTicketModel = SupportTicketModel;
