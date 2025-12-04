"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.technicianRepository = void 0;
const user_model_1 = require("../../models/user.model");
class TechnicianRepository {
    // ✅ Get technician profile (self)
    async getTechnicianProfile(technicianId) {
        const technician = await user_model_1.UserModel.findById(technicianId);
        if (!technician)
            throw new Error("Technician not found");
        return technician;
    }
    // ✅ Update technician profile
    async updateTechnicianProfile(technicianId, updateData) {
        const technician = await user_model_1.UserModel.findById(technicianId);
        if (!technician)
            throw new Error("Technician not found");
        Object.assign(technician, updateData);
        await technician.save();
        return technician;
    }
}
const technicianRepository = new TechnicianRepository();
exports.technicianRepository = technicianRepository;
