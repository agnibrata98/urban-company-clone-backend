import { Types } from "mongoose";

export interface PaymentInterface {
  bookingId: Types.ObjectId | string;
  userId: Types.ObjectId | string;
  technicianId: Types.ObjectId | string;
  amount: number;
  paymentMethod: string;
  paymentStatus: string;
  transactionId: string;
}