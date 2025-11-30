import { Types } from "mongoose";

export interface MessageInterface {
  senderId: Types.ObjectId | string;
  message: string;
  createdAt: Date;
}

export interface SupportTicketInterface {
  userId: Types.ObjectId | string;
  bookingId: Types.ObjectId | string;
  issue: string;
  status: string;
  assignedTo?: Types.ObjectId | string;
  messages?: MessageInterface[];
}