import { model, Schema, Types } from "mongoose";
import Joi from "joi";
import { RoleInterface } from "../interface/role.interface";

//validation schema
export const RoleSchemaValidate = Joi.object({
  name: Joi.string()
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


const RoleSchema = new Schema<RoleInterface>(
  {
    name: { type: String, required: true },
    // permissions: [{ type: String }],
  },
  { timestamps: true }
);

const RoleModel = model<RoleInterface>("Role", RoleSchema);

export { RoleModel };
