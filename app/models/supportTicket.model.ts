import { model, Schema } from "mongoose";
import { SupportTicketInterface } from "../interface/supportTicket.interface";
import Joi from "joi";

// ✅ Nested Message Schema
const MessageSchema = Joi.object({
  senderId: Joi.string()
    .required()
    .messages({
      "string.base": "Sender ID must be a string",
      "string.empty": "Sender ID is required",
      "any.required": "Sender ID is required",
    }),

  message: Joi.string()
    .required()
    .max(500)
    .messages({
      "string.base": "Message must be a string",
      "string.empty": "Message is required",
      "string.max": "Message cannot exceed 500 characters",
      "any.required": "Message is required",
    }),

  createdAt: Joi.date()
    .default(() => new Date())
    .messages({
      "date.base": "CreatedAt must be a valid date",
    }),
});

// ✅ Main Support Ticket Schema Validation
export const SupportTicketSchemaValidate = Joi.object({
  userId: Joi.string()
    .required()
    .messages({
      "string.base": "User ID must be a string",
      "string.empty": "User ID is required",
      "any.required": "User ID is required",
    }),

  bookingId: Joi.string()
    .required()
    .messages({
      "string.base": "Booking ID must be a string",
      "string.empty": "Booking ID is required",
      "any.required": "Booking ID is required",
    }),

  issue: Joi.string()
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

  status: Joi.string()
    .valid("open", "in_progress", "resolved")
    .default("open")
    .messages({
      "any.only": "Status must be one of: open, in_progress, or resolved",
    }),

  assignedTo: Joi.string()
    .optional()
    .allow(null, "")
    .messages({
      "string.base": "AssignedTo must be a string",
    }),

  messages: Joi.array()
    .items(MessageSchema)
    .optional()
    .default([])
    .messages({
      "array.base": "Messages must be an array of message objects",
    }),
});


const SupportTicketSchema = new Schema<SupportTicketInterface>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    bookingId: { type: Schema.Types.ObjectId, ref: "Booking", required: true },
    issue: { type: String, required: true },
    status: { type: String, enum: ["open", "in_progress", "resolved"], default: "open" },
    assignedTo: { type: Schema.Types.ObjectId, ref: "User" },
    messages: [
      {
        senderId: { type: Schema.Types.ObjectId, ref: "User" },
        message: String,
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true }
);


const SupportTicketModel = model<SupportTicketInterface>("SupportTicket", SupportTicketSchema);

export { SupportTicketModel };