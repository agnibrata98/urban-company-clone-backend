import { ServiceModel } from "../../models/service.model";


class ServiceRepository {
  // ✅ Create service
  async createService(data: any) {
    try {
      const service = new ServiceModel(data);
      return await service.save();
    } catch (error) {
      throw new Error("Failed to create service: " + error);
    }
  }

  // ✅ Get all services with category populated
  async getAllServices() {
    try {
      return await ServiceModel.aggregate([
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
    } catch (error) {
      throw new Error("Failed to fetch services: " + error);
    }
  }

  // ✅ Get one service by ID
  async getServiceById(id: string) {
    try {
      return await ServiceModel.findById(id);
    } catch (error) {
      throw new Error("Failed to fetch service: " + error);
    }
  }

  // ✅ Update service
  async updateService(id: string, data: any) {
    try {
      return await ServiceModel.findByIdAndUpdate(id, data, { new: true });
    } catch (error) {
      throw new Error("Failed to update service: " + error);
    }
  }

  // ✅ Delete service
  async deleteService(id: string) {
    try {
      return await ServiceModel.findByIdAndDelete(id);
    } catch (error) {
      throw new Error("Failed to delete service: " + error);
    }
  }
}


const serviceRepository = new ServiceRepository();

export { serviceRepository };
