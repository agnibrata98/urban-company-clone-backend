"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RoleModel = exports.RoleSchemaValidate = void 0;
const mongoose_1 = require("mongoose");
const joi_1 = __importDefault(require("joi"));
//validation schema
exports.RoleSchemaValidate = joi_1.default.object({
    name: joi_1.default.string()
        .required()
        .min(3)
        .max(50)
        .messages({
        "string.base": "Role name must be a string",
        "string.empty": "Role name is required",
        "string.min": "Role name must be at least 3 characters long",
        "string.max": "Role name cannot exceed 50 characters",
        "any.required": "Role name is required",
    }),
    // permissions: Joi.array()
    //   .items(
    //     Joi.string().valid(
    //       "manage_users",
    //       "manage_bookings",
    //       "view_reports",
    //       "manage_services",
    //       "manage_payments",
    //       "assign_technician",
    //       "handle_disputes",
    //       "send_notifications"
    //     ).messages({
    //       "any.only": "Permission must be one of the allowed permission types",
    //     })
    //   )
    //   .default([])
    //   .messages({
    //     "array.base": "Permissions must be an array of strings",
    //   }),
});
const RoleSchema = new mongoose_1.Schema({
    name: { type: String, required: true },
    // permissions: [{ type: String }],
}, { timestamps: true });
const RoleModel = (0, mongoose_1.model)("Role", RoleSchema);
exports.RoleModel = RoleModel;
