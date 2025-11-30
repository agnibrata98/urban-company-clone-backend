import { Request, Response } from "express";
import { categoryRepository } from "../../repositories/ejs/category.repository";

class CategoryController {
  // ✅ Render Add Category Page
  async getCreateCategoryPage(req: Request, res: Response) {
    try {
      const loggedInUser = (req as any).user;
      res.render("admin/create-category", {
        title: "Create Category",
        success_create_category: req.flash("success_create_category"),
        error_create_category: req.flash("error_create_category"),
        data: loggedInUser,
      });
    } catch (error) {
      console.log(error);
      req.flash("error_create_category", "Unable to load category creation page");
      res.redirect("/admin/categories");
    }
  }

  // ✅ Create Category
  async createCategory(req: Request, res: Response) {
    try {
      const { name, subcategories, icon } = req.body;

      if (!name) {
        req.flash("error_create_category", "Category name is required");
        return res.redirect("/admin/create-category");
      }

      const payload = {
        name,
        subcategories: subcategories
          ? subcategories.split(",").map((s: string) => s.trim())
          : [],
        icon,
      };

      await categoryRepository.createCategory(payload);

      req.flash("success_create_category", "Category created successfully!");
      res.redirect("/categories");
    } catch (error: any) {
      req.flash("error_create_category", error.message || "Failed to create category");
      res.redirect("/admin/create-category");
    }
  }

  // ✅ Get All Categories
  async getAllCategories(req: Request, res: Response) {
    try {
      const loggedInUser = (req as any).user;
      const categories = await categoryRepository.getAllCategories();

      res.render("admin/category", {
        title: "All Categories",
        categories,
        success_categories: req.flash("success_categories"),
        error_categories: req.flash("error_categories"),
        data: loggedInUser,
      });
    } catch (error) {
      console.log(error);
      req.flash("error_categories", "Failed to load categories");
      res.redirect("/admin");
    }
  }

  // ✅ Render Edit Category Page
  async getEditCategoryPage(req: Request, res: Response) {
    try {
      const loggedInUser = (req as any).user;
      const category = await categoryRepository.getCategoryById(req.params.id);

      if (!category) {
        req.flash("error_edit_category", "Category not found");
        return res.redirect("/admin/categories");
      }

      res.render("admin/edit-category", {
        title: "Edit Category",
        category,
        success_edit_category: req.flash("success_edit_category"),
        error_edit_category: req.flash("error_edit_category"),
        data: loggedInUser,
      });
    } catch (error) {
      console.log(error);
      req.flash("error_edit_category", "Unable to load edit page");
      res.redirect("/admin/categories");
    }
  }

  // ✅ Update Category
  async updateCategory(req: Request, res: Response) {
    try {
      const { name, subcategories, icon } = req.body;
      const id = req.params.id;

      const payload = {
        name,
        subcategories: subcategories
          ? subcategories.split(",").map((s: string) => s.trim())
          : [],
        icon,
      };

      await categoryRepository.updateCategory(id, payload);

      req.flash("success_edit_category", "Category updated successfully!");
      res.redirect("/admin/categories");
    } catch (error: any) {
      req.flash("error_edit_category", error.message || "Failed to update category");
      res.redirect(`/admin/edit-category/${req.params.id}`);
    }
  }

  // ✅ Delete Category
  async deleteCategory(req: Request, res: Response) {
    try {
      const id = req.params.id;
      await categoryRepository.deleteCategory(id);

      req.flash("success_delete_category", "Category deleted successfully!");
      res.redirect("/admin/categories");
    } catch (error: any) {
      req.flash("error_delete_category", error.message || "Failed to delete category");
      res.redirect("/admin/categories");
    }
  }
}

export const categoryController = new CategoryController();
