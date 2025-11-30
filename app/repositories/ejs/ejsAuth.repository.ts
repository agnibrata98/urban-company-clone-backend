import { UserInterface } from "../../interface/user.interface";
import { RoleModel } from "../../models/role.model";
import { UserModel } from "../../models/user.model";
import bcrypt from "bcryptjs";



class EjsAuthRepository {
  // Create Technician
  async registerTechnician(data: UserInterface) {
    try {
      // Find the Technician role
      console.log("🧩 Step 1: Finding Technician role...");
      const technicianRole = await RoleModel.findOne({ name: "technician" });
      if (!technicianRole) throw new Error("Technician role not found");

      // Check if email already exists
      console.log("🧩 Step 2: Checking for existing email...");
      const existingUser = await UserModel.findOne({ email: data.email });
      if (existingUser) throw new Error("Email already registered");

      // Hash password
      console.log("🧩 Step 3: Hashing password...");
      const hashedPassword = await bcrypt.hash(data.password, 10);

      // Create Technician user
      console.log("🧩 Step 4: Creating technician user...");
      const newUser = await UserModel.create({
        ...data,
        password: hashedPassword,
        roleId: technicianRole._id,
      });

      console.log("✅ Step 5: User created:", newUser._id);

      return { success: true, message: "Technician registered successfully", data: newUser };
    } catch (error: any) {
        console.error("💥 Repository Error (full):", error);
      return { success: false, message: error.message };
    }
  }
}

const ejsAuthRepository = new EjsAuthRepository();

export { ejsAuthRepository };