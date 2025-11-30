import { CategoryModel } from "../../models/category.model";
import { ServiceModel } from "../../models/service.model";


class ServiceRepository {
  // Fetch all service categories
  // 🔹 Browse services by category
  async getServicesByCategory(categoryId: string) {
    try {
      // ✅ Check if category exists
      const category = await CategoryModel.findById(categoryId);
      if (!category) {
        return { success: false, message: "Category not found", data: [] };
      }

      // ✅ Fetch all services under that category
      const services = await ServiceModel.find({ categoryId }).sort({ createdAt: -1 });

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
    } catch (error: any) {
      throw new Error("Error fetching services: " + error.message);
    }
  }

  // Fetch all services
  async getAllServices() {
    try {
      const services = await ServiceModel.find().sort({ createdAt: -1 });
      return {
        success: true,
        message: "All services fetched successfully",
        data: services,
      };
    } catch (error: any) {
      throw new Error("Error fetching all services: " + error.message);
    }
  }

};


const serviceRepository = new ServiceRepository();

export { serviceRepository };