"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.serviceController = void 0;
const service_repository_1 = require("../../repositories/api/service.repository");
class ServiceController {
    async getServicesByCategory(req, res) {
        try {
            const { categoryId } = req.params;
            const result = await service_repository_1.serviceRepository.getServicesByCategory(categoryId);
            res.status(200).json(result);
        }
        catch (err) {
            res.status(500).json({
                success: false,
                message: err.message || "Server Error",
            });
        }
    }
    async getAllServices(req, res) {
        try {
            const result = await service_repository_1.serviceRepository.getAllServices();
            res.status(200).json(result);
        }
        catch (err) {
            res.status(500).json({
                success: false,
                message: err.message || "Server Error",
            });
        }
    }
}
exports.serviceController = new ServiceController();
