"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ServiceModel = exports.ServiceSchemaValidate = void 0;
const mongoose_1 = require("mongoose");
const joi_1 = __importDefault(require("joi"));
exports.ServiceSchemaValidate = joi_1.default.object({
    categoryId: joi_1.default.string()
        .required()
        .messages({
        "string.base": "Category ID must be a string",
        "string.empty": "Category ID is required",
        "any.required": "Category ID is required",
    }),
    name: joi_1.default.string()
        .min(3)
        .max(100)
        .required()
        .messages({
        "string.base": "Service name must be a string",
        "string.empty": "Service name is required",
        "string.min": "Service name must be at least 3 characters long",
        "string.max": "Service name cannot exceed 100 characters",
        "any.required": "Service name is required",
    }),
    description: joi_1.default.string()
        .max(500)
        .optional()
        .allow("")
        .messages({
        "string.base": "Description must be a string",
        "string.max": "Description cannot exceed 500 characters",
    }),
    price: joi_1.default.number()
        .positive()
        .required()
        .messages({
        "number.base": "Price must be a number",
        "number.positive": "Price must be a positive value",
        "any.required": "Price is required",
    }),
    estimatedDuration: joi_1.default.string()
        .max(50)
        .optional()
        .allow("")
        .messages({
        "string.base": "Estimated duration must be a string",
        "string.max": "Estimated duration cannot exceed 50 characters",
    }),
});
const ServiceSchema = new mongoose_1.Schema({
    categoryId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Category", required: true },
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    estimatedDuration: { type: String },
}, { timestamps: true });
const ServiceModel = (0, mongoose_1.model)("Service", ServiceSchema);
exports.ServiceModel = ServiceModel;
