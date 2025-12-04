"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serviceController = void 0;
const service_repository_1 = require("../../repositories/ejs/service.repository");
const category_repository_1 = require("../../repositories/ejs/category.repository");
class ServiceController {
    // Render Create Service Page
    async getCreateServicePage(req, res) {
        try {
            const loggedInUser = req.user;
            const categories = await category_repository_1.categoryRepository.getAllCategories();
            res.render("admin/create-service", {
                title: "Create Service",
                categories,
                success_create_service: req.flash("success_create_service"),
                error_create_service: req.flash("error_create_service"),
                data: loggedInUser
            });
        }
        catch (error) {
            console.log(error);
            req.flash("error_create_service", "Unable to load create service page");
            res.redirect("/services");
        }
    }
    // ✅ Create Service
    async createService(req, res) {
        try {
            const { categoryId, name, description, price, estimatedDuration } = req.body;
            if (!categoryId || !name || !price) {
                req.flash("error_create_service", "Category, Name, and Price are required");
                return res.redirect("/create-service");
            }
            const payload = { categoryId, name, description, price, estimatedDuration };
            await service_repository_1.serviceRepository.createService(payload);
            req.flash("success_create_service", "Service created successfully!");
            res.redirect("/services");
        }
        catch (error) {
            req.flash("error_create_service", error.message || "Failed to create service");
            res.redirect("/create-service");
        }
    }
    // ✅ Get All Services
    async getAllServices(req, res) {
        try {
            const loggedInUser = req.user;
            const services = await service_repository_1.serviceRepository.getAllServices();
            res.render("admin/services", {
                title: "All Services",
                services,
                success_services: req.flash("success_services"),
                error_services: req.flash("error_services"),
                data: loggedInUser
            });
        }
        catch (error) {
            console.log(error);
            req.flash("error_services", "Failed to load services");
            //   res.redirect("/admin");
        }
    }
    // ✅ Render Edit Service Page
    async getEditServicePage(req, res) {
        try {
            const loggedInUser = req.user;
            const service = await service_repository_1.serviceRepository.getServiceById(req.params.id);
            const categories = await category_repository_1.categoryRepository.getAllCategories();
            if (!service) {
                req.flash("error_edit_service", "Service not found");
                return res.redirect("/admin/services");
            }
            res.render("admin/edit-service", {
                title: "Edit Service",
                service,
                categories,
                success_edit_service: req.flash("success_edit_service"),
                error_edit_service: req.flash("error_edit_service"),
                data: loggedInUser
            });
        }
        catch (error) {
            console.log(error);
            req.flash("error_edit_service", "Unable to load edit service page");
            res.redirect("/services");
        }
    }
    // ✅ Update Service
    async updateService(req, res) {
        try {
            const { categoryId, name, description, price, estimatedDuration } = req.body;
            const id = req.params.id;
            const payload = { categoryId, name, description, price, estimatedDuration };
            await service_repository_1.serviceRepository.updateService(id, payload);
            req.flash("success_edit_service", "Service updated successfully!");
            res.redirect("/services");
        }
        catch (error) {
            req.flash("error_edit_service", error.message || "Failed to update service");
            res.redirect(`/edit-service/${req.params.id}`);
        }
    }
    // ✅ Delete Service
    async deleteService(req, res) {
        try {
            const id = req.params.id;
            await service_repository_1.serviceRepository.deleteService(id);
            req.flash("success_delete_service", "Service deleted successfully!");
            res.redirect("/services");
        }
        catch (error) {
            req.flash("error_delete_service", error.message || "Failed to delete service");
            res.redirect("/services");
        }
    }
}
exports.serviceController = new ServiceController();
