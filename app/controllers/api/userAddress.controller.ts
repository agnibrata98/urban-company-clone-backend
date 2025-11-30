import { Request, Response } from "express";
import { userAddressRepository } from "../../repositories/api/userAddressRepository";

class UserAddressController {
  // ✅ Add address
  async addAddress(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const newAddress = await userAddressRepository.addAddress(userId, req.body);
      res.status(201).json({
        success: true,
        message: "Address added successfully",
        data: newAddress,
      });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ✅ Update address
  async updateAddress(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const { index } = req.params;
      const updated = await userAddressRepository.updateAddress(
        userId,
        parseInt(index),
        req.body
      );
      res.status(200).json({
        success: true,
        message: "Address updated successfully",
        data: updated,
      });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ✅ Get all addresses
  async getAddresses(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const addresses = await userAddressRepository.getAddresses(userId);
      res.status(200).json({
        success: true,
        data: addresses,
      });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }

  // ✅ Delete address
  async deleteAddress(req: Request, res: Response) {
    try {
      const userId = (req as any).user.id;
      const { index } = req.params;
      await userAddressRepository.deleteAddress(userId, parseInt(index));
      res.status(200).json({
        success: true,
        message: "Address deleted successfully",
      });
    } catch (error: any) {
      res.status(400).json({ success: false, message: error.message });
    }
  }
}

export const userAddressController = new UserAddressController();
