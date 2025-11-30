import { model, Schema } from "mongoose";
import { OtpInterface } from "../interface/otp.interface";

// Defining Schema
const OtpSchema = new Schema<OtpInterface> ({
  userId: {type: Schema.Types.ObjectId, ref: 'user', required: true},
  otp: {type: String, required: true},
  createdAt: {type: Date, default: Date.now, expires: '5m'},
});

// Model
const OtpModel = model<OtpInterface>('Otp', OtpSchema);

export { OtpModel }
