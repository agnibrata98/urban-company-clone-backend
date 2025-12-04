"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.technicianController = void 0;
const technician_repository_1 = require("../../repositories/ejs/technician.repository");
class TechnicianController {
    async getTechnicianDashboard(req, res) {
        try {
            const technicianId = req.user.id;
            console.log(req.user);
            const technician = await technician_repository_1.technicianRepository.getTechnicianProfile(technicianId);
            res.render('technician/technician-dashboard', {
                title: "Technician dashboard",
                data: technician
            });
        }
        catch (error) {
            console.log(error);
        }
    }
    // ✅ View profile (self)
    async getProfile(req, res) {
        try {
            const technicianId = req.user.id;
            const loggedInUser = req.user;
            const technician = await technician_repository_1.technicianRepository.getTechnicianProfile(technicianId);
            res.render("technician/profile", { technician, data: loggedInUser });
        }
        catch (error) {
            res.render("error", { message: error.message });
        }
    }
    // ✅ Update profile
    async updateProfile(req, res) {
        try {
            const technicianId = req.user.id;
            const updateData = req.body;
            // Convert comma-separated skills, documents, and serviceArea into arrays
            if (updateData.skills) {
                updateData.skills = updateData.skills
                    .split(",")
                    .map((s) => s.trim());
            }
            if (updateData.documents) {
                updateData.documents = updateData.documents
                    .split(",")
                    .map((d) => d.trim());
            }
            // Handle service area (if entered manually as text)
            if (updateData.serviceArea && typeof updateData.serviceArea === "string") {
                updateData.serviceArea = updateData.serviceArea.split(",").map((a) => a.trim());
            }
            // ✅ Handle service area with coordinates (from map)
            // ✅ Now handle addresses (with map lat/lng)
            if (updateData.label &&
                updateData.address &&
                updateData.city &&
                updateData.pincode &&
                updateData.location) {
                updateData.addresses = [
                    {
                        label: updateData.label,
                        address: updateData.address,
                        city: updateData.city,
                        pincode: updateData.pincode,
                        location: {
                            lat: parseFloat(updateData.location.lat),
                            lng: parseFloat(updateData.location.lng),
                        },
                    },
                ];
            }
            // if (updateData.serviceArea) {
            // updateData.serviceArea = updateData.serviceArea
            //     .split(",")
            //     .map((a: string) => a.trim());
            // }
            if (req.file)
                updateData.profilePic = req.file.path;
            const updated = await technician_repository_1.technicianRepository.updateTechnicianProfile(technicianId, updateData);
            req.flash("success_update_technician", "Profile updated successfully!");
            res.redirect("/technicians/profile");
        }
        catch (error) {
            req.flash("error_update_technician", error.message);
            res.redirect("/technicians/profile");
        }
    }
}
exports.technicianController = new TechnicianController();
