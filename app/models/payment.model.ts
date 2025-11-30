import { model, Schema } from "mongoose";
import { PaymentInterface } from "../interface/payment.interface";
import Joi from "joi";

export const PaymentSchemaValidate = Joi.object({
  bookingId: Joi.string()
    .required()
    .messages({
      "string.base": "Booking ID must be a string",
      "string.empty": "Booking ID is required",
      "any.required": "Booking ID is required",
    }),

  userId: Joi.string()
    .required()
    .messages({
      "string.base": "User ID must be a string",
      "string.empty": "User ID is required",
      "any.required": "User ID is required",
    }),

  technicianId: Joi.string()
    .optional()
    .allow(null, "")
    .messages({
      "string.base": "Technician ID must be a string",
    }),

  amount: Joi.number()
    .positive()
    .required()
    .messages({
      "number.base": "Amount must be a number",
      "number.positive": "Amount must be greater than 0",
      "any.required": "Amount is required",
    }),

  paymentMethod: Joi.string()
    .valid("razorpay", "stripe", "cash", "upi", "wallet")
    .required()
    .messages({
      "string.base": "Payment method must be a string",
      "any.only": "Payment method must be one of: razorpay, stripe, cash, upi, wallet",
      "any.required": "Payment method is required",
    }),

  paymentStatus: Joi.string()
    .valid("pending", "success", "failed", "refunded")
    .default("pending")
    .messages({
      "any.only": "Payment status must be one of: pending, success, failed, refunded",
    }),

  transactionId: Joi.string()
    .optional()
    .allow(null, "")
    .messages({
      "string.base": "Transaction ID must be a string",
    }),
});


const PaymentSchema = new Schema<PaymentInterface>(
  {
    bookingId: { type: Schema.Types.ObjectId, ref: "Booking" },
    userId: { type: Schema.Types.ObjectId, ref: "User" },
    technicianId: { type: Schema.Types.ObjectId, ref: "User" },
    amount: { type: Number, required: true },
    paymentMethod: String,
    paymentStatus: String,
    transactionId: String,
  },
  { timestamps: true }
);


const PaymentModel = model<PaymentInterface>("Payment", PaymentSchema);

export { PaymentModel };