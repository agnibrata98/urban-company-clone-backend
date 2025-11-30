import { model, Schema } from "mongoose";
import { ServiceInterface } from "../interface/service.interface";
import Joi from "joi";

export const ServiceSchemaValidate = Joi.object({
  categoryId: Joi.string()
    .required()
    .messages({
      "string.base": "Category ID must be a string",
      "string.empty": "Category ID is required",
      "any.required": "Category ID is required",
    }),

  name: Joi.string()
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

  description: Joi.string()
    .max(500)
    .optional()
    .allow("")
    .messages({
      "string.base": "Description must be a string",
      "string.max": "Description cannot exceed 500 characters",
    }),

  price: Joi.number()
    .positive()
    .required()
    .messages({
      "number.base": "Price must be a number",
      "number.positive": "Price must be a positive value",
      "any.required": "Price is required",
    }),

  estimatedDuration: Joi.string()
    .max(50)
    .optional()
    .allow("")
    .messages({
      "string.base": "Estimated duration must be a string",
      "string.max": "Estimated duration cannot exceed 50 characters",
    }),
});


const ServiceSchema = new Schema<ServiceInterface>(
  {
    categoryId: { type: Schema.Types.ObjectId, ref: "Category", required: true },
    name: { type: String, required: true },
    description: { type: String },
    price: { type: Number, required: true },
    estimatedDuration: { type: String },
  },
  { timestamps: true }
);


const ServiceModel = model<ServiceInterface>("Service", ServiceSchema);

export { ServiceModel };