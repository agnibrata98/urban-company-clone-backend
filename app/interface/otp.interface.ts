import { Types } from "mongoose";

export interface OtpInterface {
    userId: Types.ObjectId | string;
    otp: string;
    createdAt?: Date;
}