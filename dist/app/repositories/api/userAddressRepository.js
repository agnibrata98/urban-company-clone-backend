"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userAddressRepository = void 0;
const axios_1 = __importDefault(require("axios"));
const user_model_1 = require("../../models/user.model");
// const maptiler_api_key = process.env.MAPTILER_API_KEY
class UserAddressRepository {
    // ✅ Add a new address
    // async addAddress(userId: string, addressData: any) {
    //   const user = await UserModel.findById(userId);
    //   if (!user) throw new Error("User not found");
    //   if (!user.addresses) user.addresses = [];
    //   user.addresses.push(addressData);
    //   await user.save();
    //   return user.addresses[user.addresses.length - 1];
    // }
    async addAddress(userId, addressData) {
        const user = await user_model_1.UserModel.findById(userId);
        if (!user)
            throw new Error("User not found");
        const fullAddress = `${addressData.address}, ${addressData.city}, ${addressData.pincode}`;
        let lat = 0, lng = 0;
        try {
            // ✅ Use MapTiler geocoding
            const apiKey = process.env.MAPTILER_API_KEY;
            const response = await axios_1.default.get(`https://api.maptiler.com/geocoding/${encodeURIComponent(fullAddress)}.json?key=${apiKey}`);
            const data = response.data;
            if (data.features && data.features.length > 0) {
                lat = data.features[0].center[1];
                lng = data.features[0].center[0];
            }
            else {
                throw new Error("Could not find location coordinates");
            }
        }
        catch (error) {
            console.error("Geocoding failed:", error);
            throw new Error("Failed to fetch coordinates from address");
        }
        const addressObj = {
            label: addressData.label,
            address: addressData.address,
            city: addressData.city,
            pincode: addressData.pincode,
            location: { lat, lng },
        };
        // ✅ Push into addresses array
        user.addresses = user.addresses || [];
        user.addresses.push(addressObj);
        await user.save();
        return addressObj;
    }
    // ✅ Update an existing address (by index)
    async updateAddress(userId, addressIndex, updateData) {
        const user = await user_model_1.UserModel.findById(userId);
        if (!user)
            throw new Error("User not found");
        if (!user.addresses || !user.addresses[addressIndex])
            throw new Error("Address not found");
        Object.assign(user.addresses[addressIndex], updateData);
        await user.save();
        return user.addresses[addressIndex];
    }
    // ✅ Get all addresses for user
    async getAddresses(userId) {
        const user = await user_model_1.UserModel.findById(userId, "addresses");
        if (!user)
            throw new Error("User not found");
        return user.addresses || [];
    }
    // ✅ Delete a specific address
    async deleteAddress(userId, addressIndex) {
        const user = await user_model_1.UserModel.findById(userId);
        if (!user)
            throw new Error("User not found");
        if (!user.addresses || !user.addresses[addressIndex])
            throw new Error("Address not found");
        user.addresses.splice(addressIndex, 1);
        await user.save();
        return true;
    }
}
exports.userAddressRepository = new UserAddressRepository();
