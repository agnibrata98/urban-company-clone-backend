"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryController = void 0;
const allCategory_repository_1 = require("../../repositories/api/allCategory.repository");
class CategoryController {
    async browseCategories(req, res) {
        try {
            const result = await allCategory_repository_1.categoryRepository.browseCategories();
            res.status(200).json(result);
        }
        catch (err) {
            res.status(500).json({
                success: false,
                message: err.message || "Server Error"
            });
        }
    }
}
exports.categoryController = new CategoryController();
