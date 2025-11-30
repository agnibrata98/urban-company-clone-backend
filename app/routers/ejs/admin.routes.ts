import express from 'express';
import { adminController } from '../../controllers/ejs/admin.controller';
import { verifyRoleToken } from '../../middleware/VerifyRoleToken';


const adminRouter=express.Router()

// get method [get] for getting all courses list
adminRouter.get('/create-role', adminController.getCreateRolesPage);
adminRouter.post('/create-role/submit', adminController.createRole);

// for getting all roles page
adminRouter.get('/all-role', adminController.getAllRoles);

adminRouter.get('/admin-dashboard', verifyRoleToken('admin'), adminController.getAdminDashboardPage);

adminRouter.get(
  "/notifications",
  verifyRoleToken("admin"),
  adminController.getNotifications
);

adminRouter.get(
  "/chats",
  verifyRoleToken("admin"),
  adminController.listChats
);

adminRouter.get(
  "/chats/:chatId",
  verifyRoleToken("admin"),
  adminController.getChatPage
);
adminRouter.get(
  "/bookings",
  verifyRoleToken("admin"),
  adminController.getAllBookingPage
);

export {adminRouter};