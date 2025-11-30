import { Request, Response } from "express";
import { serviceRepository } from "../../repositories/ejs/service.repository";
import { categoryRepository } from "../../repositories/ejs/category.repository";

class ServiceController {
  // Render Create Service Page
  async getCreateServicePage(req: Request, res: Response) {
    try {
      const loggedInUser = (req as any).user;
      const categories = await categoryRepository.getAllCategories();

      res.render("admin/create-service", {
        title: "Create Service",
        categories,
        success_create_service: req.flash("success_create_service"),
        error_create_service: req.flash("error_create_service"),
        data: loggedInUser
      });
    } catch (error) {
      console.log(error);
      req.flash("error_create_service", "Unable to load create service page");
      res.redirect("/services");
    }
  }

  // ✅ Create Service
  async createService(req: Request, res: Response) {
    try {
      const { categoryId, name, description, price, estimatedDuration } = req.body;

      if (!categoryId || !name || !price) {
        req.flash("error_create_service", "Category, Name, and Price are required");
        return res.redirect("/create-service");
      }

      const payload = { categoryId, name, description, price, estimatedDuration };
      await serviceRepository.createService(payload);

      req.flash("success_create_service", "Service created successfully!");
      res.redirect("/services");
    } catch (error: any) {
      req.flash("error_create_service", error.message || "Failed to create service");
      res.redirect("/create-service");
    }
  }

  // ✅ Get All Services
  async getAllServices(req: Request, res: Response) {
    try {
      const loggedInUser = (req as any).user;
      const services = await serviceRepository.getAllServices();

      res.render("admin/services", {
        title: "All Services",
        services,
        success_services: req.flash("success_services"),
        error_services: req.flash("error_services"),
        data: loggedInUser
      });
    } catch (error) {
      console.log(error);
      req.flash("error_services", "Failed to load services");
    //   res.redirect("/admin");
    }
  }

  // ✅ Render Edit Service Page
  async getEditServicePage(req: Request, res: Response) {
    try {
      const loggedInUser = (req as any).user;
      const service = await serviceRepository.getServiceById(req.params.id);
      const categories = await categoryRepository.getAllCategories();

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
    } catch (error) {
      console.log(error);
      req.flash("error_edit_service", "Unable to load edit service page");
      res.redirect("/services");
    }
  }

  // ✅ Update Service
  async updateService(req: Request, res: Response) {
    try {
      const { categoryId, name, description, price, estimatedDuration } = req.body;
      const id = req.params.id;

      const payload = { categoryId, name, description, price, estimatedDuration };
      await serviceRepository.updateService(id, payload);

      req.flash("success_edit_service", "Service updated successfully!");
      res.redirect("/services");
    } catch (error: any) {
      req.flash("error_edit_service", error.message || "Failed to update service");
      res.redirect(`/edit-service/${req.params.id}`);
    }
  }

  // ✅ Delete Service
  async deleteService(req: Request, res: Response) {
    try {
      const id = req.params.id;
      await serviceRepository.deleteService(id);

      req.flash("success_delete_service", "Service deleted successfully!");
      res.redirect("/services");
    } catch (error: any) {
      req.flash("error_delete_service", error.message || "Failed to delete service");
      res.redirect("/services");
    }
  }
}

export const serviceController = new ServiceController();
