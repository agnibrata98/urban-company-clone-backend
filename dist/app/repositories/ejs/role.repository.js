"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.roleRepository = void 0;
const role_model_1 = require("../../models/role.model");
class RoleRepository {
    // Create a new role
    async createRole(data) {
        const existingRole = await role_model_1.RoleModel.findOne({ name: data.name });
        if (existingRole) {
            throw new Error("Role already exists");
        }
        const newRole = await role_model_1.RoleModel.create(data);
        return newRole;
    }
    // Get all roles
    async getAllRoles() {
        const roles = await role_model_1.RoleModel.find().sort({ createdAt: -1 });
        return roles;
    }
}
const roleRepository = new RoleRepository();
exports.roleRepository = roleRepository;
