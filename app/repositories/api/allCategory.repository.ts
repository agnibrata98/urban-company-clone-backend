import { CategoryModel } from "../../models/category.model";


class CategoryRepository {
  // Fetch all service categories
  async browseCategories() {
    try {
      const categories = await CategoryModel.find().sort({ createdAt: -1 });

      if (!categories || categories.length === 0) {
        return { success: false, message: "No categories found", data: [] };
      }

      return {
        success: true,
        message: "Service categories fetched successfully",
        data: categories,
      };
    } catch (error: any) {
      throw new Error("Error fetching categories: " + error.message);
    }
  }
};


const categoryRepository = new CategoryRepository();

export { categoryRepository };