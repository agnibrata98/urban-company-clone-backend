import { model, Schema } from "mongoose";
import { FeedbackInterface } from "../interface/feedback.interface";


const feedbackSchema = new Schema<FeedbackInterface> (
  {
    bookingId: {
      type: Schema.Types.ObjectId,
      ref: 'booking',
      required: true,
    },
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'user',
      required: true,
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      trim: true,
    },
  },
  {timestamps: true}
);

const FeedbackModel = model<FeedbackInterface> ('Feedback', feedbackSchema);

export {FeedbackModel};
