"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserModel = exports.TechnicianRegisterValidate = exports.UserSchemaValidate = void 0;
const mongoose_1 = require("mongoose");
const joi_1 = __importDefault(require("joi"));
// Address schema
const AddressSchema = joi_1.default.object({
    label: joi_1.default.string().required().messages({
        "string.base": "Address label must be a string",
        "string.empty": "Address label is required",
        "any.required": "Address label is required",
    }),
    address: joi_1.default.string().required().messages({
        "string.base": "Address must be a string",
        "string.empty": "Address is required",
        "any.required": "Address is required",
    }),
    city: joi_1.default.string().required().messages({
        "string.base": "City must be a string",
        "string.empty": "City is required",
        "any.required": "City is required",
    }),
    pincode: joi_1.default.string()
        .pattern(/^[0-9]{5,6}$/)
        .required()
        .messages({
        "string.pattern.base": "Pincode must be 5–6 digits",
        "any.required": "Pincode is required",
    }),
    location: joi_1.default.object({
        lat: joi_1.default.number().required().messages({
            "number.base": "Latitude must be a number",
            "any.required": "Latitude is required",
        }),
        lng: joi_1.default.number().required().messages({
            "number.base": "Longitude must be a number",
            "any.required": "Longitude is required",
        }),
    }),
});
// 🧩 Main user validation schema
exports.UserSchemaValidate = joi_1.default.object({
    name: joi_1.default.string().min(3).max(50).required().messages({
        "string.base": "Name must be a string",
        "string.empty": "Name is required",
        "string.min": "Name must be at least 3 characters long",
        "any.required": "Name is required",
    }),
    email: joi_1.default.string()
        .email()
        .required()
        .messages({
        "string.email": "Email must be a valid email address",
        "string.empty": "Email is required",
        "any.required": "Email is required",
    }),
    password: joi_1.default.string()
        .min(6)
        .required()
        .messages({
        "string.base": "Password must be a string",
        "string.empty": "Password is required",
        "string.min": "Password must be at least 6 characters long",
        "any.required": "Password is required",
    }),
    phone: joi_1.default.string()
        .pattern(/^[0-9]{10}$/)
        .optional()
        .messages({
        "string.pattern.base": "Phone number must be 10 digits",
    }),
    profilePic: joi_1.default.string().uri().optional().messages({
        "string.uri": "Profile picture must be a valid URL",
    }),
    roleId: joi_1.default.string().required().messages({
        "string.base": "Role ID must be a string",
        "any.required": "Role ID is required",
    }),
    verified: joi_1.default.boolean().default(false),
    skills: joi_1.default.array().items(joi_1.default.string()).optional().messages({
        "array.base": "Skills must be an array of strings",
    }),
    documents: joi_1.default.array().items(joi_1.default.string().uri()).optional().messages({
        "array.base": "Documents must be an array of file URLs",
    }),
    serviceArea: joi_1.default.array().items(joi_1.default.string()).optional().messages({
        "array.base": "Service area must be an array of strings",
    }),
    availability: joi_1.default.boolean().default(true),
    earnings: joi_1.default.number().min(0).default(0).messages({
        "number.base": "Earnings must be a number",
    }),
    addresses: joi_1.default.array().items(AddressSchema).optional().messages({
        "array.base": "Addresses must be an array of address objects",
    }),
});
exports.TechnicianRegisterValidate = joi_1.default.object({
    name: joi_1.default.string().min(3).max(50).required().messages({
        "string.empty": "Name is required",
    }),
    email: joi_1.default.string().email().required().messages({
        "string.email": "Valid email required",
    }),
    password: joi_1.default.string().min(6).required().messages({
        "string.min": "Password must be at least 6 characters",
    }),
});
const UserSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String },
    profilePic: { type: String },
    roleId: { type: mongoose_1.Schema.Types.ObjectId, ref: "Role", required: true },
    verified: { type: Boolean, default: false },
    isSupportAdmin: { type: Boolean, default: false },
    skills: [String],
    documents: [String],
    serviceArea: [String],
    availability: { type: Boolean, default: true },
    earnings: { type: Number, default: 0 },
    addresses: [
        {
            label: String,
            address: String,
            city: String,
            pincode: String,
            location: { lat: Number, lng: Number },
        },
    ],
}, { timestamps: true });
const UserModel = (0, mongoose_1.model)("User", UserSchema);
exports.UserModel = UserModel;
