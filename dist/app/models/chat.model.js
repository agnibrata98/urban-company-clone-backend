"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatModel = exports.ChatSchemaValidate = void 0;
const mongoose_1 = require("mongoose");
const joi_1 = __importDefault(require("joi"));
// ✅ Message Schema (nested)
const MessageSchema = joi_1.default.object({
    senderId: joi_1.default.string()
        .required()
        .messages({
        "string.base": "Sender ID must be a string",
        "string.empty": "Sender ID is required",
        "any.required": "Sender ID is required",
    }),
    receiverId: joi_1.default.string()
        .required()
        .messages({
        "string.base": "Receiver ID must be a string",
        "string.empty": "Receiver ID is required",
        "any.required": "Receiver ID is required",
    }),
    message: joi_1.default.string()
        .allow("")
        .optional()
        .messages({
        "string.base": "Message must be a string",
    }),
    type: joi_1.default.string()
        .valid("text", "image")
        .default("text")
        .messages({
        "any.only": "Message type must be either 'text' or 'image'",
    }),
    createdAt: joi_1.default.date()
        .default(() => new Date())
        .messages({
        "date.base": "CreatedAt must be a valid date",
    }),
});
// ✅ Chat Schema Validation
exports.ChatSchemaValidate = joi_1.default.object({
    participants: joi_1.default.array()
        .items(joi_1.default.string().required().messages({
        "string.base": "Participant ID must be a string",
        "string.empty": "Participant ID cannot be empty",
        "any.required": "Participant ID is required",
    }))
        .min(2)
        .required()
        .messages({
        "array.base": "Participants must be an array of user IDs",
        "array.min": "At least two participants are required for a chat",
        "any.required": "Participants are required",
    }),
    messages: joi_1.default.array()
        .items(MessageSchema)
        .optional()
        .default([])
        .messages({
        "array.base": "Messages must be an array of message objects",
    }),
    isSupportChat: joi_1.default.boolean()
        .default(false)
        .messages({
        "boolean.base": "isSupportChat must be a boolean value",
    }),
});
const ChatSchema = new mongoose_1.Schema({
    participants: [{ type: mongoose_1.Schema.Types.ObjectId, ref: "User" }],
    messages: [
        {
            senderId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User" },
            receiverId: { type: mongoose_1.Schema.Types.ObjectId, ref: "User", required: true },
            message: String,
            type: { type: String, enum: ["text", "image"], default: "text" },
            createdAt: { type: Date, default: Date.now },
        },
    ],
    isSupportChat: { type: Boolean, default: false },
}, { timestamps: true });
const ChatModel = (0, mongoose_1.model)("Chat", ChatSchema);
exports.ChatModel = ChatModel;
