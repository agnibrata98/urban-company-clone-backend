import { Request, Response } from "express";
import { roleRepository } from "../../repositories/ejs/role.repository";
import { RoleSchemaValidate } from "../../models/role.model";
import { userManagementRepository } from "../../repositories/ejs/userManagement.repository";
import { notificationRepository } from "../../repositories/ejs/bookingNotification.repository";
import { NotificationModel } from "../../models/notification.model";
import { ChatModel } from "../../models/chat.model";
import mongoose from "mongoose";
import { BookingModel } from "../../models/booking.model";

class AdminController {
  async getCreateRolesPage(req: Request, res: Response) {
    try {
      const loggedInUser = (req as any).user;
      console.log((req as any).user);
      res.render("admin/create-role", {
        title: "Create Role Page",
        success_create_role: req.flash("success_create_role"),
        error_create_role: req.flash("error_create_role"),
        validation_error_create_role: req.flash("validation_error_create_role"),
        data: loggedInUser
      });
    } catch (error) {
      console.log(error);
    }
  }

  // ✅ Render all roles in EJS
  async getAllRoles(req: Request, res: Response) {
    try {
      const loggedInUser = (req as any).user;
      console.log((req as any).user);

      const roles = await roleRepository.getAllRoles();
      res.render("admin/roles", {
        title: "All Roles",
        roles,
        success_load_roles: req.flash("success_load_roles"),
        error_load_roles: req.flash("error_load_roles"),
        data: loggedInUser
      });
    } catch (err) {
      req.flash("error_load_roles", "Failed to load roles");
      res.redirect("/admin/all-role");
    }
  }

  // ✅ Handle Role Creation
  async createRole(req: Request, res: Response) {
    try {
       // 👇 Convert comma-separated permissions to array
      // const permissionsArray = req.body.permissions
      //   ?.split(",")
      //   .map((perm: string) => perm.trim())
      //   .filter((perm: string) => perm !== "");

      const payload = {
        name: req.body.name,
        // permissions: permissionsArray,
      };
      const { error } = RoleSchemaValidate.validate(payload, {
        abortEarly: false
      });
      if (error) {
        const messages = error.details.map(d => d.message);
        req.flash("validation_error_create_role", messages.join(", "));
        return res.redirect("/admin/create-role");
      }

      await roleRepository.createRole(payload);
      req.flash("success_create_role", "Role created successfully");
      return res.redirect("/admin/all-role");
    } catch (err: any) {
      req.flash("error_create_role", err.message || "Failed to create role");
      return res.redirect("/admin/create-role");
    }
  }

  async getAdminDashboardPage(req: Request, res: Response) {
    try {
      const loggedInUser = (req as any).user;
      console.log((req as any).user);
      res.render('admin/admin-dashboard', {
        title: "Admin Dashboard",
        success_admin_dashboard: req.flash("success_admin_dashboard"),
        error_admin_dashboard: req.flash("error_admin_dashboard"),
        data: loggedInUser
      })
    } catch (error) {
      console.log(error);
    }
  }

  async approveTechnician(req: Request, res: Response) {
    try {
      const id = req.params.id;
      await userManagementRepository.approveTechnician(id);
      req.flash("success_approve_technician", "Technician approved successfully!");
      res.redirect("/technicians");
    } catch (error: any) {
      req.flash("error_approve_technician", "Failed to approve technician");
      res.redirect("/technicians");
    }
  }

  async getAllBookingPage(req: Request, res: Response) {
    try {
      const bookings = await BookingModel.find()
      .populate("userId", "name email phone")
      .populate("technicianId", "name email phone")
      .populate("serviceId", "name price")
      .populate("categoryId", "name")
      .sort({ createdAt: -1 });
      res.render("admin/all-bookings", {
        title: "All Bookings",
        data: (req as any).user,
        bookings
      });
    } catch (error) {
      console.log(error);
    }
  }

  async getNotifications(req: Request, res: Response) {
    try {
      const loggedInUser = (req as any).user;
      const notifications = await NotificationModel.find({ forRole: "admin" })
        .sort({ createdAt: -1 })
        .lean();

      // ✅ Mark unread as read when visiting full page
      await NotificationModel.updateMany({ forRole: "admin", read: false }, { read: true });

      res.render("admin/notifications", {
        title: "Notifications",
        data: loggedInUser,
        notifications,
      });
    } catch (error: any) {
      res.render("error", { message: error.message });
    }
  }

// LIST CHATS
// -------------------------------
async listChats(req: Request, res: Response) {
  try {
    const adminId = (req.user as any).id;
    console.log(adminId);

    const chats = await ChatModel.find({
      participants: adminId,
      isSupportChat: true,
    })
      .populate("participants", "name email")
      .sort({ updatedAt: -1 });

      console.log(JSON.stringify(chats, null, 2)); // <---- ADD THIS

    res.render("admin/chat", {
      title: "Chats",
      adminId,
      chats,
      chat: null,
      user: null,
    });
  } catch (err) {
    res.redirect("/admin");
  }
}

// -------------------------------
// OPEN CHAT
// -------------------------------
async getChatPage(req: Request, res: Response) {
  try {
    const adminId = (req.user as any).id;
    const chatId = req.params.chatId;

    const chat = await ChatModel.findById(chatId)
      .populate("participants", "name email")
      .populate("messages.senderId", "name email")
      .populate("messages.receiverId", "name email");

    if (!chat) return res.redirect("/admin/chats");

    const user = chat.participants.find(
      (p) => p._id.toString() !== adminId.toString()
    );

    const chats = await ChatModel.find({
      participants: adminId,
      isSupportChat: true,
    })
      .populate("participants", "name email")
      .sort({ updatedAt: -1 });

    res.render("admin/chat", {
      title: "Chat Window",
      adminId,
      chats,
      chat,
      user,
    });
  } catch (err) {
    res.redirect("/admin/chats");
  }
}


}

export const adminController = new AdminController();
