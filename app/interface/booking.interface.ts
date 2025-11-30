import { Types } from "mongoose";

export interface BookingInterface {
  userId: Types.ObjectId | string;
  technicianId: Types.ObjectId | string;
  serviceId: Types.ObjectId | string;
  categoryId: Types.ObjectId | string;
  bookingDate: Date;
  timeSlot: string;
  address: object;
  status: string;
  paymentStatus: string;
  totalAmount: number;
  chatId?: Types.ObjectId | string;
  paymentInfo: {
    stripeSessionId: string;
    paymentIntentId: string;
    paymentProvider: string;
  }
}