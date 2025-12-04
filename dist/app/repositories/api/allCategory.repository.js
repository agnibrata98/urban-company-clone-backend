"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryRepository = void 0;
const category_model_1 = require("../../models/category.model");
class CategoryRepository {
    // Fetch all service categories
    async browseCategories() {
        try {
            const categories = await category_model_1.CategoryModel.find().sort({ createdAt: -1 });
            if (!categories || categories.length === 0) {
                return { success: false, message: "No categories found", data: [] };
            }
            return {
                success: true,
                message: "Service categories fetched successfully",
                data: categories,
            };
        }
        catch (error) {
            throw new Error("Error fetching categories: " + error.message);
        }
    }
}
;
const categoryRepository = new CategoryRepository();
exports.categoryRepository = categoryRepository;
