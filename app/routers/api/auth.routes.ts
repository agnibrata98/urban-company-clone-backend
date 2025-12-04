import express from 'express';
import { authController } from '../../controllers/api/auth.controller';
import profileImageUpload from '../../helper/ProfileImageUpload';


const apiAuthRouter=express.Router()

/**
 * @swagger
 * tags:
 *   name: Authentication
 *   description: User auth APIs
 */


/**
 * @swagger
 * /auth/register:
 *   post:
 *     summary: Register a new user with profile picture
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *               - email
 *               - password
 *               - phone
 *               - profilePic
 *             properties:
 *               name:
 *                 type: string
 *                 example: John Doe
 *               email:
 *                 type: string
 *                 example: john@gmail.com
 *               password:
 *                 type: string
 *                 example: John@123
 *               phone:
 *                 type: string
 *                 example: "9876543210"
 *               profilePic:
 *                 type: string
 *                 format: binary
 *     responses:
 *       201:
 *         description: User registered successfully (OTP sent to email/phone)
 *       400:
 *         description: Validation error or user already exists
 */
// post method for testing registration api
apiAuthRouter.post('/register', profileImageUpload.single("profilePic"), authController.register);


/**
 * @swagger
 * /auth/login:
 *   post:
 *     summary: Login user
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - password
 *             properties:
 *               email:
 *                 type: string
 *                 example: john@gmail.com
 *               password:
 *                 type: string
 *                 example: John@123
 *     responses:
 *       200:
 *         description: Login success, access & refresh token returned
 *       401:
 *         description: Invalid credentials
 */
// for login api
apiAuthRouter.post("/login", authController.login);


/**
 * @swagger
 * /auth/verify-otp:
 *   post:
 *     summary: Verify OTP during registration
 *     tags: [Authentication]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - email
 *               - otp
 *             properties:
 *               email:
 *                 type: string
 *                 example: john@gmail.com
 *               otp:
 *                 type: string
 *                 example: "123456"
 *     responses:
 *       200:
 *         description: OTP verified successfully
 *       400:
 *         description: Invalid or expired OTP
 */
// for verify otp
apiAuthRouter.post("/verify-otp", authController.verifyOtp);


/**
 * @swagger
 * /auth/logout:
 *   post:
 *     summary: Logout user
 *     tags: [Authentication]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: User logged out successfully
 *       401:
 *         description: Invalid or expired token
 */
// for logout api
apiAuthRouter.post("/logout", authController.logout);


/**
 * @swagger
 * /auth/refresh-token:
 *   get:
 *     summary: Generate a new access token using refresh token
 *     tags: [Authentication]
 *     responses:
 *       200:
 *         description: New access token generated
 *       401:
 *         description: Invalid refresh token
 */
// New route to refresh access token
apiAuthRouter.get("/refresh-token", authController.refreshToken);


export {apiAuthRouter};