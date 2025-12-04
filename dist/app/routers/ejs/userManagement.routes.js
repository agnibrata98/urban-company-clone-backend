"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userManagementrouter = void 0;
const express_1 = __importDefault(require("express"));
const userManagement_controller_1 = require("../../controllers/ejs/userManagement.controller");
const VerifyRoleToken_1 = require("../../middleware/VerifyRoleToken");
const admin_controller_1 = require("../../controllers/ejs/admin.controller");
const userManagementrouter = express_1.default.Router();
exports.userManagementrouter = userManagementrouter;
// ✅ Protect all admin routes
// ✅ manage users
userManagementrouter.get("/users", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), userManagement_controller_1.userManagementController.getAllUsers);
// ✅ Manage Technicians
userManagementrouter.get("/technicians", (0, VerifyRoleToken_1.verifyRoleToken)("admin"), userManagement_controller_1.userManagementController.getAllTechnicians);
userManagementrouter.get("/block-user/:id", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), userManagement_controller_1.userManagementController.blockUser);
userManagementrouter.get("/unblock-user/:id", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), userManagement_controller_1.userManagementController.unblockUser);
// 🧑‍🔧 Technician Management Routes
userManagementrouter.get("/approve-technician/:id", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), admin_controller_1.adminController.approveTechnician);
