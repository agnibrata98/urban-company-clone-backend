import { Request, Response } from "express";
import { categoryRepository } from "../../repositories/api/allCategory.repository";

class CategoryController {
  async browseCategories(req: Request, res: Response) {
    try {
      const result = await categoryRepository.browseCategories();

      res.status(200).json(result);
    } catch (err: any) {
      res.status(500).json({
        success: false,
        message: err.message || "Server Error"
      });
    }
  }
}

export const categoryController = new CategoryController();
