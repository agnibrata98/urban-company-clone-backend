"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adminController = void 0;
const role_repository_1 = require("../../repositories/ejs/role.repository");
const role_model_1 = require("../../models/role.model");
const userManagement_repository_1 = require("../../repositories/ejs/userManagement.repository");
const notification_model_1 = require("../../models/notification.model");
const chat_model_1 = require("../../models/chat.model");
const booking_model_1 = require("../../models/booking.model");
class AdminController {
    async getCreateRolesPage(req, res) {
        try {
            const loggedInUser = req.user;
            console.log(req.user);
            res.render("admin/create-role", {
                title: "Create Role Page",
                success_create_role: req.flash("success_create_role"),
                error_create_role: req.flash("error_create_role"),
                validation_error_create_role: req.flash("validation_error_create_role"),
                data: loggedInUser
            });
        }
        catch (error) {
            console.log(error);
        }
    }
    // ✅ Render all roles in EJS
    async getAllRoles(req, res) {
        try {
            const loggedInUser = req.user;
            console.log(req.user);
            const roles = await role_repository_1.roleRepository.getAllRoles();
            res.render("admin/roles", {
                title: "All Roles",
                roles,
                success_load_roles: req.flash("success_load_roles"),
                error_load_roles: req.flash("error_load_roles"),
                data: loggedInUser
            });
        }
        catch (err) {
            req.flash("error_load_roles", "Failed to load roles");
            res.redirect("/admin/all-role");
        }
    }
    // ✅ Handle Role Creation
    async createRole(req, res) {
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
            const { error } = role_model_1.RoleSchemaValidate.validate(payload, {
                abortEarly: false
            });
            if (error) {
                const messages = error.details.map(d => d.message);
                req.flash("validation_error_create_role", messages.join(", "));
                return res.redirect("/admin/create-role");
            }
            await role_repository_1.roleRepository.createRole(payload);
            req.flash("success_create_role", "Role created successfully");
            return res.redirect("/admin/all-role");
        }
        catch (err) {
            req.flash("error_create_role", err.message || "Failed to create role");
            return res.redirect("/admin/create-role");
        }
    }
    async getAdminDashboardPage(req, res) {
        try {
            const loggedInUser = req.user;
            console.log(req.user);
            res.render('admin/admin-dashboard', {
                title: "Admin Dashboard",
                success_admin_dashboard: req.flash("success_admin_dashboard"),
                error_admin_dashboard: req.flash("error_admin_dashboard"),
                data: loggedInUser
            });
        }
        catch (error) {
            console.log(error);
        }
    }
    async approveTechnician(req, res) {
        try {
            const id = req.params.id;
            await userManagement_repository_1.userManagementRepository.approveTechnician(id);
            req.flash("success_approve_technician", "Technician approved successfully!");
            res.redirect("/technicians");
        }
        catch (error) {
            req.flash("error_approve_technician", "Failed to approve technician");
            res.redirect("/technicians");
        }
    }
    async getAllBookingPage(req, res) {
        try {
            const bookings = await booking_model_1.BookingModel.find()
                .populate("userId", "name email phone")
                .populate("technicianId", "name email phone")
                .populate("serviceId", "name price")
                .populate("categoryId", "name")
                .sort({ createdAt: -1 });
            res.render("admin/all-bookings", {
                title: "All Bookings",
                data: req.user,
                bookings
            });
        }
        catch (error) {
            console.log(error);
        }
    }
    async getNotifications(req, res) {
        try {
            const loggedInUser = req.user;
            const notifications = await notification_model_1.NotificationModel.find({ forRole: "admin" })
                .sort({ createdAt: -1 })
                .lean();
            // ✅ Mark unread as read when visiting full page
            await notification_model_1.NotificationModel.updateMany({ forRole: "admin", read: false }, { read: true });
            res.render("admin/notifications", {
                title: "Notifications",
                data: loggedInUser,
                notifications,
            });
        }
        catch (error) {
            res.render("error", { message: error.message });
        }
    }
    // LIST CHATS
    // -------------------------------
    async listChats(req, res) {
        try {
            const adminId = req.user.id;
            console.log(adminId);
            const chats = await chat_model_1.ChatModel.find({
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
        }
        catch (err) {
            res.redirect("/admin");
        }
    }
    // -------------------------------
    // OPEN CHAT
    // -------------------------------
    async getChatPage(req, res) {
        try {
            const adminId = req.user.id;
            const chatId = req.params.chatId;
            const chat = await chat_model_1.ChatModel.findById(chatId)
                .populate("participants", "name email")
                .populate("messages.senderId", "name email")
                .populate("messages.receiverId", "name email");
            if (!chat)
                return res.redirect("/admin/chats");
            const user = chat.participants.find((p) => p._id.toString() !== adminId.toString());
            const chats = await chat_model_1.ChatModel.find({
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
        }
        catch (err) {
            res.redirect("/admin/chats");
        }
    }
}
exports.adminController = new AdminController();
