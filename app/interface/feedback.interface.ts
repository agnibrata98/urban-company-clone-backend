import { Types } from "mongoose";

export interface FeedbackInterface {
  bookingId: Types.ObjectId;
  userId: Types.ObjectId;
  technicianId: Types.ObjectId;
  rating: number;
  comment?: string;
}
