"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userManagementController = void 0;
const userManagement_repository_1 = require("../../repositories/ejs/userManagement.repository");
class UserManagementController {
    // ✅ Render all normal users
    async getAllUsers(req, res) {
        try {
            const loggedInUser = req.user;
            const users = await userManagement_repository_1.userManagementRepository.getAllUsersByRole("user");
            res.render("admin/users", {
                title: "All Users",
                users,
                success_users: req.flash("success_users"),
                error_users: req.flash("error_users"),
                success_block_user: req.flash("success_block_user"),
                success_unblock_user: req.flash("success_unblock_user"),
                error_block_user: req.flash("error_block_user"),
                data: loggedInUser
            });
        }
        catch (error) {
            console.log(error);
            req.flash("error_users", "Failed to load users");
            res.redirect("/users");
        }
    }
    // ✅ Render all technicians
    async getAllTechnicians(req, res) {
        try {
            const loggedInUser = req.user;
            const technicians = await userManagement_repository_1.userManagementRepository.getAllUsersByRole("technician");
            res.render("admin/technicians", {
                title: "All Technicians",
                technicians,
                success_tech: req.flash("success_tech"),
                error_tech: req.flash("error_tech"),
                success_block_tech: req.flash("success_block_tech"),
                success_unblock_tech: req.flash("success_unblock_tech"),
                error_block_tech: req.flash("error_block_tech"),
                data: loggedInUser
            });
        }
        catch (error) {
            console.log(error);
            req.flash("error_tech", "Failed to load technicians");
            res.redirect("/technicians");
        }
    }
    // ✅ Block user
    async blockUser(req, res) {
        try {
            const id = req.params.id;
            await userManagement_repository_1.userManagementRepository.blockUser(id);
            req.flash("success_block_user", "User blocked successfully!");
            res.redirect("/users");
        }
        catch (error) {
            console.log(error);
            req.flash("error_block_user", error.message || "Failed to block user");
            res.redirect("/users");
        }
    }
    // ✅ Unblock user
    async unblockUser(req, res) {
        try {
            const id = req.params.id;
            await userManagement_repository_1.userManagementRepository.unblockUser(id);
            req.flash("success_unblock_user", "User unblocked successfully!");
            res.redirect("/users");
        }
        catch (error) {
            console.log(error);
            req.flash("error_block_user", error.message || "Failed to unblock user");
            res.redirect("/users");
        }
    }
}
exports.userManagementController = new UserManagementController();
