import { Request, Response } from "express";
import { technicianRepository } from "../../repositories/ejs/technician.repository";

class TechnicianController {
    async getTechnicianDashboard (req: Request, res: Response) {
        try {
            const technicianId = (req as any).user.id;
            console.log((req as any).user);
            const technician = await technicianRepository.getTechnicianProfile(technicianId);
            res.render('technician/technician-dashboard', {
                title: "Technician dashboard",
                data: technician
            })
        } catch (error) {
            console.log(error);
        }
    }

    // ✅ View profile (self)
  async getProfile(req: Request, res: Response) {
    try {
      const technicianId = (req as any).user.id;
      const loggedInUser = (req as any).user;
      const technician = await technicianRepository.getTechnicianProfile(technicianId);
      res.render("technician/profile", { technician, data: loggedInUser });
    } catch (error: any) {
      res.render("error", { message: error.message });
    }
  }

    // ✅ Update profile
  async updateProfile(req: Request, res: Response) {
    try {
      const technicianId = (req as any).user.id;
      const updateData = req.body;

       // Convert comma-separated skills, documents, and serviceArea into arrays
        if (updateData.skills) {
        updateData.skills = updateData.skills
            .split(",")
            .map((s: string) => s.trim());
        }

        if (updateData.documents) {
        updateData.documents = updateData.documents
            .split(",")
            .map((d: string) => d.trim());
        }

        // Handle service area (if entered manually as text)
    if (updateData.serviceArea && typeof updateData.serviceArea === "string") {
      updateData.serviceArea = updateData.serviceArea.split(",").map((a: string) => a.trim());
    }

    // ✅ Handle service area with coordinates (from map)
    // ✅ Now handle addresses (with map lat/lng)
    if (
      updateData.label &&
      updateData.address &&
      updateData.city &&
      updateData.pincode &&
      updateData.location
    ) {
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

      if (req.file) updateData.profilePic = req.file.path;

      const updated = await technicianRepository.updateTechnicianProfile(technicianId, updateData);

      req.flash("success_update_technician", "Profile updated successfully!");
      res.redirect("/technicians/profile");
    } catch (error: any) {
      req.flash("error_update_technician", error.message);
      res.redirect("/technicians/profile");
    }
  }
}

export const technicianController = new TechnicianController();