import { RoleInterface } from "../../interface/role.interface";
import { RoleModel } from "../../models/role.model";


class RoleRepository {
  // Create a new role
  async createRole(data: RoleInterface) {
    const existingRole = await RoleModel.findOne({ name: data.name });
    if (existingRole) {
      throw new Error("Role already exists");
    }

    const newRole = await RoleModel.create(data);
    return newRole;
  }

  // Get all roles
  async getAllRoles() {
    const roles = await RoleModel.find().sort({ createdAt: -1 });
    return roles;
  }
}

const roleRepository = new RoleRepository();

export { roleRepository };