"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serviceRepository = void 0;
const service_model_1 = require("../../models/service.model");
class ServiceRepository {
    // ✅ Create service
    async createService(data) {
        try {
            const service = new service_model_1.ServiceModel(data);
            return await service.save();
        }
        catch (error) {
            throw new Error("Failed to create service: " + error);
        }
    }
    // ✅ Get all services with category populated
    async getAllServices() {
        try {
            return await service_model_1.ServiceModel.aggregate([
                {
                    $lookup: {
                        from: "categories",
                        localField: "categoryId",
                        foreignField: "_id",
                        as: "category"
                    }
                },
                { $unwind: "$category" },
                { $sort: { createdAt: -1 } }
            ]);
        }
        catch (error) {
            throw new Error("Failed to fetch services: " + error);
        }
    }
    // ✅ Get one service by ID
    async getServiceById(id) {
        try {
            return await service_model_1.ServiceModel.findById(id);
        }
        catch (error) {
            throw new Error("Failed to fetch service: " + error);
        }
    }
    // ✅ Update service
    async updateService(id, data) {
        try {
            return await service_model_1.ServiceModel.findByIdAndUpdate(id, data, { new: true });
        }
        catch (error) {
            throw new Error("Failed to update service: " + error);
        }
    }
    // ✅ Delete service
    async deleteService(id) {
        try {
            return await service_model_1.ServiceModel.findByIdAndDelete(id);
        }
        catch (error) {
            throw new Error("Failed to delete service: " + error);
        }
    }
}
const serviceRepository = new ServiceRepository();
exports.serviceRepository = serviceRepository;
