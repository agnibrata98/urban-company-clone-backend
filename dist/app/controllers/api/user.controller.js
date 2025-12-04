"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.userController = void 0;
const userDashboard_repository_1 = require("../../repositories/api/userDashboard.repository");
class UserController {
    async getUserDashboard(req, res) {
        try {
            const loggedInUser = req.user;
            // console.log(loggedInUser);
            const userId = loggedInUser?._id || loggedInUser?.id;
            if (!userId) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized",
                });
            }
            const data = await userDashboard_repository_1.userDashboardRepository.getUserDashboardData(userId);
            return res.status(200).json({
                success: true,
                message: "User dashboard data fetched successfully",
                data,
            });
        }
        catch (error) {
            console.error("Dashboard error:", error.message);
            return res.status(500).json({
                success: false,
                message: "Failed to fetch dashboard info",
                error: error.message,
            });
        }
    }
}
exports.userController = new UserController();
