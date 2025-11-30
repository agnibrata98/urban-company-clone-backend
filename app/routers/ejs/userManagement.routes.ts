import express from "express";
import { userManagementController } from "../../controllers/ejs/userManagement.controller";
import { verifyRoleToken } from "../../middleware/VerifyRoleToken";
import { adminController } from "../../controllers/ejs/admin.controller";

const userManagementrouter = express.Router();

// ✅ Protect all admin routes
// ✅ manage users
userManagementrouter.get("/users", verifyRoleToken('admin'), userManagementController.getAllUsers);
// ✅ Manage Technicians
userManagementrouter.get("/technicians", verifyRoleToken("admin"), userManagementController.getAllTechnicians);
userManagementrouter.get("/block-user/:id", verifyRoleToken('admin'), userManagementController.blockUser);
userManagementrouter.get("/unblock-user/:id", verifyRoleToken('admin'), userManagementController.unblockUser);

// 🧑‍🔧 Technician Management Routes
userManagementrouter.get("/approve-technician/:id", verifyRoleToken('admin'), adminController.approveTechnician);

export {userManagementrouter};
