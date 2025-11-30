import { Request, Response } from "express";
import { userDashboardRepository } from "../../repositories/api/userDashboard.repository";

class UserController {
    async getUserDashboard(req: Request, res: Response) {
        try {
            const loggedInUser = (req as any).user;
            // console.log(loggedInUser);

            const userId = loggedInUser?._id || loggedInUser?.id

            if (!userId) {
                return res.status(401).json({
                    success: false,
                    message: "Unauthorized",
                });
            }

            const data = await userDashboardRepository.getUserDashboardData(
                userId
            );

            return res.status(200).json({
                success: true,
                message: "User dashboard data fetched successfully",
                data,
            });
        } catch (error: any) {
            console.error("Dashboard error:", error.message);
            return res.status(500).json({
                success: false,
                message: "Failed to fetch dashboard info",
                error: error.message,
            });
        }
    }
}

export const userController = new UserController();
