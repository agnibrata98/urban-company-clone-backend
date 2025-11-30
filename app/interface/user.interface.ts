import { Types } from "mongoose";

export interface AddressInterface {
  label: string;
  address: string;
  city: string;
  pincode: string;
  location: { lat: number; lng: number };
}

export interface UserInterface {
  name: string;
  email: string;
  password: string;
  phone?: string;
  profilePic?: string;
  roleId: Types.ObjectId | string;
  verified: boolean;
  isSupportAdmin?: boolean;
  skills?: string[];
  documents?: string[];
  serviceArea?: string[];
  availability?: boolean;
  earnings?: number;
  addresses?: AddressInterface[];
}