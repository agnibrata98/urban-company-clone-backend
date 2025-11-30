import { model, Schema } from "mongoose";
import { UserInterface } from "../interface/user.interface";
import Joi from "joi";

// Address schema
const AddressSchema = Joi.object({
  label: Joi.string().required().messages({
    "string.base": "Address label must be a string",
    "string.empty": "Address label is required",
    "any.required": "Address label is required",
  }),
  address: Joi.string().required().messages({
    "string.base": "Address must be a string",
    "string.empty": "Address is required",
    "any.required": "Address is required",
  }),
  city: Joi.string().required().messages({
    "string.base": "City must be a string",
    "string.empty": "City is required",
    "any.required": "City is required",
  }),
  pincode: Joi.string()
    .pattern(/^[0-9]{5,6}$/)
    .required()
    .messages({
      "string.pattern.base": "Pincode must be 5–6 digits",
      "any.required": "Pincode is required",
    }),
  location: Joi.object({
    lat: Joi.number().required().messages({
      "number.base": "Latitude must be a number",
      "any.required": "Latitude is required",
    }),
    lng: Joi.number().required().messages({
      "number.base": "Longitude must be a number",
      "any.required": "Longitude is required",
    }),
  }),
});

// 🧩 Main user validation schema
export const UserSchemaValidate = Joi.object({
  name: Joi.string().min(3).max(50).required().messages({
    "string.base": "Name must be a string",
    "string.empty": "Name is required",
    "string.min": "Name must be at least 3 characters long",
    "any.required": "Name is required",
  }),

  email: Joi.string()
    .email()
    .required()
    .messages({
      "string.email": "Email must be a valid email address",
      "string.empty": "Email is required",
      "any.required": "Email is required",
    }),

  password: Joi.string()
    .min(6)
    .required()
    .messages({
      "string.base": "Password must be a string",
      "string.empty": "Password is required",
      "string.min": "Password must be at least 6 characters long",
      "any.required": "Password is required",
    }),

  phone: Joi.string()
    .pattern(/^[0-9]{10}$/)
    .optional()
    .messages({
      "string.pattern.base": "Phone number must be 10 digits",
    }),

  profilePic: Joi.string().uri().optional().messages({
    "string.uri": "Profile picture must be a valid URL",
  }),

  roleId: Joi.string().required().messages({
    "string.base": "Role ID must be a string",
    "any.required": "Role ID is required",
  }),

  verified: Joi.boolean().default(false),

  skills: Joi.array().items(Joi.string()).optional().messages({
    "array.base": "Skills must be an array of strings",
  }),

  documents: Joi.array().items(Joi.string().uri()).optional().messages({
    "array.base": "Documents must be an array of file URLs",
  }),

  serviceArea: Joi.array().items(Joi.string()).optional().messages({
    "array.base": "Service area must be an array of strings",
  }),

  availability: Joi.boolean().default(true),

  earnings: Joi.number().min(0).default(0).messages({
    "number.base": "Earnings must be a number",
  }),

  addresses: Joi.array().items(AddressSchema).optional().messages({
    "array.base": "Addresses must be an array of address objects",
  }),
});

export const TechnicianRegisterValidate = Joi.object({
  name: Joi.string().min(3).max(50).required().messages({
    "string.empty": "Name is required",
  }),
  email: Joi.string().email().required().messages({
    "string.email": "Valid email required",
  }),
  password: Joi.string().min(6).required().messages({
    "string.min": "Password must be at least 6 characters",
  }),
});


const UserSchema = new Schema<UserInterface>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String },
    profilePic: { type: String },
    roleId: { type: Schema.Types.ObjectId, ref: "Role", required: true },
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
  },
  { timestamps: true }
);


const UserModel = model<UserInterface>("User", UserSchema);

export { UserModel };