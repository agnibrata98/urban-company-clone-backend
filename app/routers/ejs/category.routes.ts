import express from "express";
import { categoryController } from "../../controllers/ejs/category.controller";
import { verifyRoleToken } from "../../middleware/VerifyRoleToken";

const categoryRouter = express.Router();

// ✅ Protect all admin category routes
categoryRouter.get("/create-category", verifyRoleToken('admin'), categoryController.getCreateCategoryPage);
categoryRouter.post("/create-category/submit", verifyRoleToken('admin'), categoryController.createCategory);

categoryRouter.get("/categories", verifyRoleToken('admin'), categoryController.getAllCategories);

categoryRouter.get("/edit-category/:id", verifyRoleToken('admin'), categoryController.getEditCategoryPage);
categoryRouter.post("/edit-category/:id", verifyRoleToken('admin'), categoryController.updateCategory);

categoryRouter.get("/delete-category/:id", verifyRoleToken('admin'), categoryController.deleteCategory);

export {categoryRouter};
