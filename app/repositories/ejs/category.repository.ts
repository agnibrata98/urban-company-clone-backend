import { CategoryModel } from "../../models/category.model";


class CategoryRepository {
  // ✅ Create a new category
  async createCategory(data: any) {
    try {
      const category = new CategoryModel(data);
      return await category.save();
    } catch (error) {
      throw new Error("Failed to create category: " + error);
    }
  }

  // ✅ Get all categories
  async getAllCategories() {
    try {
      return await CategoryModel.find().sort({ createdAt: -1 });
    } catch (error) {
      throw new Error("Failed to fetch categories: " + error);
    }
  }

  // ✅ Get a single category by ID
  async getCategoryById(id: string) {
    try {
      return await CategoryModel.findById(id);
    } catch (error) {
      throw new Error("Failed to fetch category: " + error);
    }
  }

  // ✅ Update category
  async updateCategory(id: string, data: any) {
    try {
      return await CategoryModel.findByIdAndUpdate(id, data, { new: true });
    } catch (error) {
      throw new Error("Failed to update category: " + error);
    }
  }

  // ✅ Delete category
  async deleteCategory(id: string) {
    try {
      return await CategoryModel.findByIdAndDelete(id);
    } catch (error) {
      throw new Error("Failed to delete category: " + error);
    }
  }
}

const categoryRepository = new CategoryRepository();

export { categoryRepository };