import { UserModel } from "../../models/user.model";

class UserManagementRepository {
  // ✅ Get all users (with role name)
  async getAllUsersByRole(roleName: string) {
    try {
      return await UserModel.aggregate([
        {
          $lookup: {
            from: "roles",
            localField: "roleId",
            foreignField: "_id",
            as: "role"
          }
        },
        { $unwind: "$role" },
        { $match: { "role.name": roleName } }, // filter by role name
        { $sort: { createdAt: -1 } },
        {
          $project: {
            name: 1,
            email: 1,
            phone: 1,
            profilePic: 1,
            verified: 1,
            availability: 1,
            earnings: 1,
            createdAt: 1,
            "role.name": 1
          }
        }
      ]);
    } catch (error) {
      throw new Error("Failed to fetch users: " + error);
    }
  }

  // ✅ Get single user by ID
  async getUserById(id: string) {
    try {
      return await UserModel.findById(id);
    } catch (error) {
      throw new Error("Failed to fetch user: " + error);
    }
  }

  // ✅ Block user
  async blockUser(id: string) {
    try {
      return await UserModel.findByIdAndUpdate(
        id,
        { availability: false },
        { new: true }
      );
    } catch (error) {
      throw new Error("Failed to block user: " + error);
    }
  }

  // ✅ Unblock user
  async unblockUser(id: string) {
    try {
      return await UserModel.findByIdAndUpdate(
        id,
        { availability: true },
        { new: true }
      );
    } catch (error) {
      throw new Error("Failed to unblock user: " + error);
    }
  }

  async approveTechnician(id: string) {
    return await UserModel.findByIdAndUpdate(
      id,
      { verified: true },
      { new: true }
    );
  }
}

const userManagementRepository = new UserManagementRepository();

export { userManagementRepository };
