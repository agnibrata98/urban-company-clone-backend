"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FaqModel = exports.ChatbotFAQSchemaValidate = void 0;
const mongoose_1 = require("mongoose");
const joi_1 = __importDefault(require("joi"));
exports.ChatbotFAQSchemaValidate = joi_1.default.object({
    question: joi_1.default.string()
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
    answer: joi_1.default.string()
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
    keywords: joi_1.default.array()
        .items(joi_1.default.string()
        .min(2)
        .messages({
        "string.base": "Each keyword must be a string",
        "string.min": "Each keyword must have at least 2 characters",
    }))
        .min(1)
        .required()
        .messages({
        "array.base": "Keywords must be an array of strings",
        "array.min": "At least one keyword is required",
        "any.required": "Keywords are required",
    }),
});
const ChatbotFAQSchema = new mongoose_1.Schema({
    question: String,
    answer: String,
    keywords: [String],
}, { timestamps: true });
const FaqModel = (0, mongoose_1.model)("Faq", ChatbotFAQSchema);
exports.FaqModel = FaqModel;
