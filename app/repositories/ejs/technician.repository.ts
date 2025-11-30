import { UserModel } from "../../models/user.model";


class TechnicianRepository {
  // ✅ Get technician profile (self)
  async getTechnicianProfile(technicianId: string) {
    const technician = await UserModel.findById(technicianId);
    if (!technician) throw new Error("Technician not found");
    return technician;
  }

  // ✅ Update technician profile
  async updateTechnicianProfile(technicianId: string, updateData: any) {
    const technician = await UserModel.findById(technicianId);
    if (!technician) throw new Error("Technician not found");

    Object.assign(technician, updateData);
    await technician.save();
    return technician;
  }
}

const technicianRepository = new TechnicianRepository();

export { technicianRepository };