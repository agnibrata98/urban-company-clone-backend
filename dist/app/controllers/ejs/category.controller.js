"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.categoryController = void 0;
const category_repository_1 = require("../../repositories/ejs/category.repository");
class CategoryController {
    // ✅ Render Add Category Page
    async getCreateCategoryPage(req, res) {
        try {
            const loggedInUser = req.user;
            res.render("admin/create-category", {
                title: "Create Category",
                success_create_category: req.flash("success_create_category"),
                error_create_category: req.flash("error_create_category"),
                data: loggedInUser,
            });
        }
        catch (error) {
            console.log(error);
            req.flash("error_create_category", "Unable to load category creation page");
            res.redirect("/admin/categories");
        }
    }
    // ✅ Create Category
    async createCategory(req, res) {
        try {
            const { name, subcategories, icon } = req.body;
            if (!name) {
                req.flash("error_create_category", "Category name is required");
                return res.redirect("/admin/create-category");
            }
            const payload = {
                name,
                subcategories: subcategories
                    ? subcategories.split(",").map((s) => s.trim())
                    : [],
                icon,
            };
            await category_repository_1.categoryRepository.createCategory(payload);
            req.flash("success_create_category", "Category created successfully!");
            res.redirect("/categories");
        }
        catch (error) {
            req.flash("error_create_category", error.message || "Failed to create category");
            res.redirect("/admin/create-category");
        }
    }
    // ✅ Get All Categories
    async getAllCategories(req, res) {
        try {
            const loggedInUser = req.user;
            const categories = await category_repository_1.categoryRepository.getAllCategories();
            res.render("admin/category", {
                title: "All Categories",
                categories,
                success_categories: req.flash("success_categories"),
                error_categories: req.flash("error_categories"),
                data: loggedInUser,
            });
        }
        catch (error) {
            console.log(error);
            req.flash("error_categories", "Failed to load categories");
            res.redirect("/admin");
        }
    }
    // ✅ Render Edit Category Page
    async getEditCategoryPage(req, res) {
        try {
            const loggedInUser = req.user;
            const category = await category_repository_1.categoryRepository.getCategoryById(req.params.id);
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
        }
        catch (error) {
            console.log(error);
            req.flash("error_edit_category", "Unable to load edit page");
            res.redirect("/admin/categories");
        }
    }
    // ✅ Update Category
    async updateCategory(req, res) {
        try {
            const { name, subcategories, icon } = req.body;
            const id = req.params.id;
            const payload = {
                name,
                subcategories: subcategories
                    ? subcategories.split(",").map((s) => s.trim())
                    : [],
                icon,
            };
            await category_repository_1.categoryRepository.updateCategory(id, payload);
            req.flash("success_edit_category", "Category updated successfully!");
            res.redirect("/admin/categories");
        }
        catch (error) {
            req.flash("error_edit_category", error.message || "Failed to update category");
            res.redirect(`/admin/edit-category/${req.params.id}`);
        }
    }
    // ✅ Delete Category
    async deleteCategory(req, res) {
        try {
            const id = req.params.id;
            await category_repository_1.categoryRepository.deleteCategory(id);
            req.flash("success_delete_category", "Category deleted successfully!");
            res.redirect("/admin/categories");
        }
        catch (error) {
            req.flash("error_delete_category", error.message || "Failed to delete category");
            res.redirect("/admin/categories");
        }
    }
}
exports.categoryController = new CategoryController();
