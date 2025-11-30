import { model, Schema } from "mongoose";
import { IChatbotFAQInterface } from "../interface/chatBotFaq.interface";
import Joi from "joi";

export const ChatbotFAQSchemaValidate = Joi.object({
  question: Joi.string()
    .min(5)
    .max(200)
    .required()
    .messages({
      "string.base": "Question must be a string",
      "string.empty": "Question is required",
      "string.min": "Question must be at least 5 characters long",
      "string.max": "Question cannot exceed 200 characters",
      "any.required": "Question is required",
    }),

  answer: Joi.string()
    .min(5)
    .max(1000)
    .required()
    .messages({
      "string.base": "Answer must be a string",
      "string.empty": "Answer is required",
      "string.min": "Answer must be at least 5 characters long",
      "string.max": "Answer cannot exceed 1000 characters",
      "any.required": "Answer is required",
    }),

  keywords: Joi.array()
    .items(
      Joi.string()
        .min(2)
        .messages({
          "string.base": "Each keyword must be a string",
          "string.min": "Each keyword must have at least 2 characters",
        })
    )
    .min(1)
    .required()
    .messages({
      "array.base": "Keywords must be an array of strings",
      "array.min": "At least one keyword is required",
      "any.required": "Keywords are required",
    }),
});


const ChatbotFAQSchema = new Schema<IChatbotFAQInterface>(
  {
    question: String,
    answer: String,
    keywords: [String],
  },
  { timestamps: true }
);

const FaqModel = model<IChatbotFAQInterface>("Faq", ChatbotFAQSchema);

export { FaqModel };