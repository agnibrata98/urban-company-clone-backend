"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ejsAuthRepository = void 0;
const role_model_1 = require("../../models/role.model");
const user_model_1 = require("../../models/user.model");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
class EjsAuthRepository {
    // Create Technician
    async registerTechnician(data) {
        try {
            // Find the Technician role
            console.log("🧩 Step 1: Finding Technician role...");
            const technicianRole = await role_model_1.RoleModel.findOne({ name: "technician" });
            if (!technicianRole)
                throw new Error("Technician role not found");
            // Check if email already exists
            console.log("🧩 Step 2: Checking for existing email...");
            const existingUser = await user_model_1.UserModel.findOne({ email: data.email });
            if (existingUser)
                throw new Error("Email already registered");
            // Hash password
            console.log("🧩 Step 3: Hashing password...");
            const hashedPassword = await bcryptjs_1.default.hash(data.password, 10);
            // Create Technician user
            console.log("🧩 Step 4: Creating technician user...");
            const newUser = await user_model_1.UserModel.create({
                ...data,
                password: hashedPassword,
                roleId: technicianRole._id,
            });
            console.log("✅ Step 5: User created:", newUser._id);
            return { success: true, message: "Technician registered successfully", data: newUser };
        }
        catch (error) {
            console.error("💥 Repository Error (full):", error);
            return { success: false, message: error.message };
        }
    }
}
const ejsAuthRepository = new EjsAuthRepository();
exports.ejsAuthRepository = ejsAuthRepository;
