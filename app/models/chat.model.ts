import { model, Schema } from "mongoose";
import { ChatInterface } from "../interface/chat.interface";
import Joi from "joi";

// ✅ Message Schema (nested)
const MessageSchema = Joi.object({
  senderId: Joi.string()
    .required()
    .messages({
      "string.base": "Sender ID must be a string",
      "string.empty": "Sender ID is required",
      "any.required": "Sender ID is required",
    }),
    receiverId: Joi.string()
    .required()
    .messages({
      "string.base": "Receiver ID must be a string",
      "string.empty": "Receiver ID is required",
      "any.required": "Receiver ID is required",
    }),

  message: Joi.string()
    .allow("")
    .optional()
    .messages({
      "string.base": "Message must be a string",
    }),

  type: Joi.string()
    .valid("text", "image")
    .default("text")
    .messages({
      "any.only": "Message type must be either 'text' or 'image'",
    }),

  createdAt: Joi.date()
    .default(() => new Date())
    .messages({
      "date.base": "CreatedAt must be a valid date",
    }),
});

// ✅ Chat Schema Validation
export const ChatSchemaValidate = Joi.object({
  participants: Joi.array()
    .items(
      Joi.string().required().messages({
        "string.base": "Participant ID must be a string",
        "string.empty": "Participant ID cannot be empty",
        "any.required": "Participant ID is required",
      })
    )
    .min(2)
    .required()
    .messages({
      "array.base": "Participants must be an array of user IDs",
      "array.min": "At least two participants are required for a chat",
      "any.required": "Participants are required",
    }),

  messages: Joi.array()
    .items(MessageSchema)
    .optional()
    .default([])
    .messages({
      "array.base": "Messages must be an array of message objects",
    }),

  isSupportChat: Joi.boolean()
    .default(false)
    .messages({
      "boolean.base": "isSupportChat must be a boolean value",
    }),
});


const ChatSchema = new Schema<ChatInterface>(
  {
    participants: [{ type: Schema.Types.ObjectId, ref: "User" }],
    messages: [
      {
        senderId: { type: Schema.Types.ObjectId, ref: "User" },
        receiverId: { type: Schema.Types.ObjectId, ref: "User", required: true },
        message: String,
        type: { type: String, enum: ["text", "image"], default: "text" },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    isSupportChat: { type: Boolean, default: false },
  },
  { timestamps: true }
);


const ChatModel = model<ChatInterface>("Chat", ChatSchema);

export { ChatModel };