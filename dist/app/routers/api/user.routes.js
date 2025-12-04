"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.userRouter = void 0;
const express_1 = __importDefault(require("express"));
const VerifyUserRoleToken_1 = require("../../middleware/VerifyUserRoleToken");
const user_controller_1 = require("../../controllers/api/user.controller");
const userRouter = express_1.default.Router();
exports.userRouter = userRouter;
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
userRouter.get("/dashboard", (0, VerifyUserRoleToken_1.verifyUserRoleToken)("user"), user_controller_1.userController.getUserDashboard);
