"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminRouter = void 0;
const express_1 = __importDefault(require("express"));
const admin_controller_1 = require("../../controllers/ejs/admin.controller");
const VerifyRoleToken_1 = require("../../middleware/VerifyRoleToken");
const adminRouter = express_1.default.Router();
exports.adminRouter = adminRouter;
// get method [get] for getting all courses list
adminRouter.get('/create-role', admin_controller_1.adminController.getCreateRolesPage);
adminRouter.post('/create-role/submit', admin_controller_1.adminController.createRole);
// for getting all roles page
adminRouter.get('/all-role', admin_controller_1.adminController.getAllRoles);
adminRouter.get('/admin-dashboard', (0, VerifyRoleToken_1.verifyRoleToken)('admin'), admin_controller_1.adminController.getAdminDashboardPage);
adminRouter.get("/notifications", (0, VerifyRoleToken_1.verifyRoleToken)("admin"), admin_controller_1.adminController.getNotifications);
adminRouter.get("/chats", (0, VerifyRoleToken_1.verifyRoleToken)("admin"), admin_controller_1.adminController.listChats);
adminRouter.get("/chats/:chatId", (0, VerifyRoleToken_1.verifyRoleToken)("admin"), admin_controller_1.adminController.getChatPage);
adminRouter.get("/bookings", (0, VerifyRoleToken_1.verifyRoleToken)("admin"), admin_controller_1.adminController.getAllBookingPage);
