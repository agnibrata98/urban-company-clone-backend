"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serviceRepository = void 0;
const category_model_1 = require("../../models/category.model");
const service_model_1 = require("../../models/service.model");
class ServiceRepository {
    // Fetch all service categories
    // 🔹 Browse services by category
    async getServicesByCategory(categoryId) {
        try {
            // ✅ Check if category exists
            const category = await category_model_1.CategoryModel.findById(categoryId);
            if (!category) {
                return { success: false, message: "Category not found", data: [] };
            }
            // ✅ Fetch all services under that category
            const services = await service_model_1.ServiceModel.find({ categoryId }).sort({ createdAt: -1 });
            if (!services || services.length === 0) {
                return {
                    success: false,
                    message: "No services found for this category",
                    data: [],
                };
            }
            return {
                success: true,
                message: `Services for category: ${category.name}`,
                data: services,
            };
        }
        catch (error) {
            throw new Error("Error fetching services: " + error.message);
        }
    }
    // Fetch all services
    async getAllServices() {
        try {
            const services = await service_model_1.ServiceModel.find().sort({ createdAt: -1 });
            return {
                success: true,
                message: "All services fetched successfully",
                data: services,
            };
        }
        catch (error) {
            throw new Error("Error fetching all services: " + error.message);
        }
    }
}
;
const serviceRepository = new ServiceRepository();
exports.serviceRepository = serviceRepository;
