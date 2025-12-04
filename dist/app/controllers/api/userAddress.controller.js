"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userAddressController = void 0;
const userAddressRepository_1 = require("../../repositories/api/userAddressRepository");
class UserAddressController {
    // ✅ Add address
    async addAddress(req, res) {
        try {
            const userId = req.user.id;
            const newAddress = await userAddressRepository_1.userAddressRepository.addAddress(userId, req.body);
            res.status(201).json({
                success: true,
                message: "Address added successfully",
                data: newAddress,
            });
        }
        catch (error) {
            res.status(400).json({ success: false, message: error.message });
        }
    }
    // ✅ Update address
    async updateAddress(req, res) {
        try {
            const userId = req.user.id;
            const { index } = req.params;
            const updated = await userAddressRepository_1.userAddressRepository.updateAddress(userId, parseInt(index), req.body);
            res.status(200).json({
                success: true,
                message: "Address updated successfully",
                data: updated,
            });
        }
        catch (error) {
            res.status(400).json({ success: false, message: error.message });
        }
    }
    // ✅ Get all addresses
    async getAddresses(req, res) {
        try {
            const userId = req.user.id;
            const addresses = await userAddressRepository_1.userAddressRepository.getAddresses(userId);
            res.status(200).json({
                success: true,
                data: addresses,
            });
        }
        catch (error) {
            res.status(400).json({ success: false, message: error.message });
        }
    }
    // ✅ Delete address
    async deleteAddress(req, res) {
        try {
            const userId = req.user.id;
            const { index } = req.params;
            await userAddressRepository_1.userAddressRepository.deleteAddress(userId, parseInt(index));
            res.status(200).json({
                success: true,
                message: "Address deleted successfully",
            });
        }
        catch (error) {
            res.status(400).json({ success: false, message: error.message });
        }
    }
}
exports.userAddressController = new UserAddressController();
