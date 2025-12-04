"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const auth_repository_1 = require("../../repositories/api/auth.repository");
class AuthController {
    async register(req, res) {
        try {
            const { name, email, password } = req.body;
            const profilePic = req.file?.path || ""; // ✅ Cloudinary image URL
            const result = await auth_repository_1.authRepository.register(name, email, password, profilePic);
            res.status(201).json({
                success: true,
                // message: "User registered successfully",
                ...result
            });
        }
        catch (err) {
            res.status(400).json({ success: false, message: err.message });
        }
    }
    async verifyOtp(req, res) {
        try {
            const { email, otp } = req.body;
            const result = await auth_repository_1.authRepository.verifyOtp(email, otp);
            res.status(200).json({ success: true, ...result });
        }
        catch (err) {
            res.status(400).json({ success: false, message: err.message });
        }
    }
    async login(req, res) {
        try {
            const { email, password } = req.body;
            const { user, accessToken, refreshToken } = await auth_repository_1.authRepository.login(email, password);
            // Set refresh token in HttpOnly cookie (secure)
            res.cookie("refreshToken", refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production", // set true in production (HTTPS)
                sameSite: "strict",
                maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
            });
            res.status(200).json({
                success: true,
                message: "Login successful",
                accessToken, // sent in response body
                user: {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    roleId: user.roleId,
                    profilePic: user.profilePic,
                },
            });
        }
        catch (err) {
            res.status(400).json({ success: false, message: err.message });
        }
    }
    async logout(req, res) {
        try {
            // Clear cookies
            res.clearCookie("accessToken", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            });
            res.clearCookie("refreshToken", {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "strict",
            });
            // Execute repository
            const result = await auth_repository_1.authRepository.logout();
            res.status(200).json({ success: true, ...result });
        }
        catch (err) {
            res.status(400).json({ success: false, message: err.message });
        }
    }
    async refreshToken(req, res) {
        try {
            const refreshToken = req.cookies.refreshToken;
            const result = await auth_repository_1.authRepository.refreshAccessToken(refreshToken);
            res.status(200).json({
                success: true,
                message: "New access token generated successfully",
                accessToken: result.accessToken,
                user: result.user,
            });
        }
        catch (err) {
            res
                .status(401)
                .json({ success: false, message: err.message || "Unauthorized" });
        }
    }
}
exports.authController = new AuthController();
