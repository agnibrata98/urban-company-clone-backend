import { Types } from "mongoose";

export interface MessageInterface {
  senderId: Types.ObjectId | string;
  receiverId: Types.ObjectId | string;
  message: string;
  type: string;
  createdAt: Date;
}

export interface ChatInterface {
  participants: Types.ObjectId[];
  messages: MessageInterface[];
  isSupportChat?: boolean;
}