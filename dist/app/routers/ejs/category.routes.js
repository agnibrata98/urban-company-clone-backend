"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryRouter = void 0;
const express_1 = __importDefault(require("express"));
const category_controller_1 = require("../../controllers/ejs/category.controller");
const VerifyRoleToken_1 = require("../../middleware/VerifyRoleToken");
const categoryRouter = express_1.default.Router();
exports.categoryRouter = categoryRouter;
// ✅ Protect all admin category routes
categoryRouter.get("/create-category", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), category_controller_1.categoryController.getCreateCategoryPage);
categoryRouter.post("/create-category/submit", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), category_controller_1.categoryController.createCategory);
categoryRouter.get("/categories", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), category_controller_1.categoryController.getAllCategories);
categoryRouter.get("/edit-category/:id", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), category_controller_1.categoryController.getEditCategoryPage);
categoryRouter.post("/edit-category/:id", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), category_controller_1.categoryController.updateCategory);
categoryRouter.get("/delete-category/:id", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), category_controller_1.categoryController.deleteCategory);
