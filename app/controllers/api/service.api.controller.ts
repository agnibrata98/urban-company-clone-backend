import { Request, Response } from "express";
import { serviceRepository } from "../../repositories/api/service.repository";

class ServiceController {
  async getServicesByCategory(req: Request, res: Response) {
    try {
      const { categoryId } = req.params;

      const result = await serviceRepository.getServicesByCategory(categoryId);
      res.status(200).json(result);
    } catch (err: any) {
      res.status(500).json({
        success: false,
        message: err.message || "Server Error",
      });
    }
  }

  async getAllServices(req: Request, res: Response) {
    try {
      const result = await serviceRepository.getAllServices();
      res.status(200).json(result);
    } catch (err: any) {
      res.status(500).json({
        success: false,
        message: err.message || "Server Error",
      });
    }
  }
}

export const serviceController = new ServiceController();
