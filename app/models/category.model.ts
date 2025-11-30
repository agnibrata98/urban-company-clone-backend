import { model, Schema } from "mongoose";
import { CategoryInterface } from "../interface/category.interface";
import Joi from "joi";

export const CategorySchemaValidate = Joi.object({
  name: Joi.string()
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

  subcategories: Joi.array()
    .items(
      Joi.string()
        .min(2)
        .messages({
          "string.base": "Subcategory must be a string",
          "string.min": "Subcategory name must be at least 2 characters long",
        })
    )
    .default([])
    .messages({
      "array.base": "Subcategories must be an array of strings",
    }),

  icon: Joi.string()
    .uri()
    .optional()
    .messages({
      "string.uri": "Icon must be a valid URL",
    }),
});


const CategorySchema = new Schema<CategoryInterface>(
  {
    name: { type: String, required: true },
    subcategories: [String],
    icon: { type: String },
  },
  { timestamps: true }
);


const CategoryModel = model<CategoryInterface>("Category", CategorySchema);

export { CategoryModel };