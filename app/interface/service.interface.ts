import { Types } from "mongoose";

export interface ServiceInterface {
  categoryId: Types.ObjectId | string;
  name: string;
  description: string;
  price: number;
  estimatedDuration: string;
}