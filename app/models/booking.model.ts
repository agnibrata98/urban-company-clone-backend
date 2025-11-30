import { model, Schema } from "mongoose";
import { BookingInterface } from "../interface/booking.interface";
import Joi from "joi";

// ✅ Address Schema (nested inside booking)
const AddressSchema = Joi.object({
  label: Joi.string().optional().messages({
    "string.base": "Address label must be a string"
  }),
  address: Joi.string().required().messages({
    "string.base": "Address must be a string",
    "string.empty": "Address is required",
    "any.required": "Address is required"
  }),
  city: Joi.string().required().messages({
    "string.base": "City must be a string",
    "string.empty": "City is required",
    "any.required": "City is required"
  }),
  pincode: Joi.string().pattern(/^[0-9]{5,6}$/).required().messages({
    "string.pattern.base": "Pincode must be 5–6 digits",
    "any.required": "Pincode is required"
  }),
  location: Joi.object({
    lat: Joi.number().required().messages({
      "number.base": "Latitude must be a number",
      "any.required": "Latitude is required"
    }),
    lng: Joi.number().required().messages({
      "number.base": "Longitude must be a number",
      "any.required": "Longitude is required"
    })
  }).required()
});

// ✅ Booking Schema Validation
export const BookingSchemaValidate = Joi.object({
  userId: Joi.string().required().messages({
    "string.base": "User ID must be a string",
    "string.empty": "User ID is required",
    "any.required": "User ID is required"
  }),

  technicianId: Joi.string().optional().allow(null, "").messages({
    "string.base": "Technician ID must be a string"
  }),

  serviceId: Joi.string().required().messages({
    "string.base": "Service ID must be a string",
    "string.empty": "Service ID is required",
    "any.required": "Service ID is required"
  }),

  categoryId: Joi.string().optional().allow(null, "").messages({
    "string.base": "Category ID must be a string"
  }),

  bookingDate: Joi.date().required().messages({
    "date.base": "Booking date must be a valid date",
    "any.required": "Booking date is required"
  }),

  timeSlot: Joi.string().required().messages({
    "string.base": "Time slot must be a string",
    "string.empty": "Time slot is required",
    "any.required": "Time slot is required"
  }),

  address: AddressSchema.required().messages({
    "object.base": "Address must be a valid object"
  }),

  status: Joi.string()
    .valid("pending", "assigned", "in_progress", "completed", "cancelled")
    .default("pending")
    .messages({
      "any.only":
        "Status must be one of: pending, assigned, in_progress, completed, or cancelled"
    }),

  paymentStatus: Joi.string()
    .valid("unpaid", "paid", "failed", "refunded")
    .default("unpaid")
    .messages({
      "any.only":
        "Payment status must be one of: unpaid, paid, failed, refunded"
    }),

  totalAmount: Joi.number().positive().required().messages({
    "number.base": "Total amount must be a number",
    "number.positive": "Total amount must be positive",
    "any.required": "Total amount is required"
  }),

  chatId: Joi.string().optional().allow(null, "").messages({
    "string.base": "Chat ID must be a string"
  })
});

const BookingSchema = new Schema<BookingInterface>(
  {
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    technicianId: { type: Schema.Types.ObjectId, ref: "User" },
    serviceId: { type: Schema.Types.ObjectId, ref: "Service", required: true },
    categoryId: { type: Schema.Types.ObjectId, ref: "Category" },
    bookingDate: { type: Date, required: true },
    timeSlot: { type: String, required: true },
    address: { type: Object },
    status: {
      type: String,
      enum: ["pending", "assigned", "in_progress", "completed", "cancelled"],
      default: "pending"
    },
    paymentStatus: {
      type: String,
      enum: ["unpaid", "paid", "failed", "refunded"],
      default: "unpaid"
    },
    totalAmount: { type: Number, required: true },
    chatId: { type: Schema.Types.ObjectId, ref: "Chat" },
    paymentInfo: {
      stripeSessionId: { type: String },
      paymentIntentId: { type: String },
      paymentProvider: { type: String }
    }
  },
  { timestamps: true }
);

const BookingModel = model<BookingInterface>("Booking", BookingSchema);

export { BookingModel };
