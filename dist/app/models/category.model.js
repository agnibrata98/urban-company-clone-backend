"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CategoryModel = exports.CategorySchemaValidate = void 0;
const mongoose_1 = require("mongoose");
const joi_1 = __importDefault(require("joi"));
exports.CategorySchemaValidate = joi_1.default.object({
    name: joi_1.default.string()
        .min(3)
        .max(50)
        .required()
        .messages({
        "string.base": "Category name must be a string",
        "string.empty": "Category name is required",
        "string.min": "Category name must be at least 3 characters long",
        "string.max": "Category name cannot exceed 50 characters",
        "any.required": "Category name is required",
    }),
    subcategories: joi_1.default.array()
        .items(joi_1.default.string()
        .min(2)
        .messages({
        "string.base": "Subcategory must be a string",
        "string.min": "Subcategory name must be at least 2 characters long",
    }))
        .default([])
        .messages({
        "array.base": "Subcategories must be an array of strings",
    }),
    icon: joi_1.default.string()
        .uri()
        .optional()
        .messages({
        "string.uri": "Icon must be a valid URL",
    }),
});
const CategorySchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    subcategories: [String],
    icon: { type: String },
}, { timestamps: true });
const CategoryModel = (0, mongoose_1.model)("Category", CategorySchema);
exports.CategoryModel = CategoryModel;
