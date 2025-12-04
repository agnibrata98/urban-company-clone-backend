"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryRepository = void 0;
const category_model_1 = require("../../models/category.model");
class CategoryRepository {
    // ✅ Create a new category
    async createCategory(data) {
        try {
            const category = new category_model_1.CategoryModel(data);
            return await category.save();
        }
        catch (error) {
            throw new Error("Failed to create category: " + error);
        }
    }
    // ✅ Get all categories
    async getAllCategories() {
        try {
            return await category_model_1.CategoryModel.find().sort({ createdAt: -1 });
        }
        catch (error) {
            throw new Error("Failed to fetch categories: " + error);
        }
    }
    // ✅ Get a single category by ID
    async getCategoryById(id) {
        try {
            return await category_model_1.CategoryModel.findById(id);
        }
        catch (error) {
            throw new Error("Failed to fetch category: " + error);
        }
    }
    // ✅ Update category
    async updateCategory(id, data) {
        try {
            return await category_model_1.CategoryModel.findByIdAndUpdate(id, data, { new: true });
        }
        catch (error) {
            throw new Error("Failed to update category: " + error);
        }
    }
    // ✅ Delete category
    async deleteCategory(id) {
        try {
            return await category_model_1.CategoryModel.findByIdAndDelete(id);
        }
        catch (error) {
            throw new Error("Failed to delete category: " + error);
        }
    }
}
const categoryRepository = new CategoryRepository();
exports.categoryRepository = categoryRepository;
