import express from "express";
import { verifyUserRoleToken } from "../../middleware/VerifyUserRoleToken";
import { userController } from "../../controllers/api/user.controller";

const userRouter = express.Router();

/**
 * @swagger
 * tags:
 *   name: User
 *   description: User-related API endpoints
 */

/**
 * @swagger
 * /user/dashboard:
 *   get:
 *     summary: Get user dashboard details
 *     tags: [User]
 *     security:
 *       - BearerAuth: []
 *     description: Fetches user profile info, booking stats, notifications, or any other dashboard data.
 *     responses:
 *       200:
 *         description: Dashboard data fetched successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Dashboard data retrieved successfully
 *                 data:
 *                   type: object
 *                   properties:
 *                     user:
 *                       type: object
 *                       example:
 *                         _id: "675cbf498735b632ff093bc1"
 *                         name: "John Doe"
 *                         email: "john@gmail.com"
 *                         phone: "9876543210"
 *                         profilePic: "https://cloudinary.com/john.png"
 *                     totalBookings:
 *                       type: number
 *                       example: 12
 *                     pendingBookings:
 *                       type: number
 *                       example: 3
 *                     completedBookings:
 *                       type: number
 *                       example: 9
 *       401:
 *         description: Unauthorized — Token missing or invalid
 *       500:
 *         description: Internal server error
 */

// ✅ Add a new address
userRouter.get("/dashboard", verifyUserRoleToken("user"), userController.getUserDashboard);


export {userRouter};
