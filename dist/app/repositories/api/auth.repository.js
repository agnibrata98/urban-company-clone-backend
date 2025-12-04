"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authRepository = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const user_model_1 = require("../../models/user.model");
const role_model_1 = require("../../models/role.model");
const Jwt_1 = require("../../helper/Jwt");
const EmailVerify_1 = require("../../helper/EmailVerify");
const otp_model_1 = require("../../models/otp.model");
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
class AuthRepository {
    // Register
    async register(name, email, password, profilePic) {
        const existing = await user_model_1.UserModel.findOne({ email });
        if (existing)
            throw new Error("Email already exists");
        const role = await role_model_1.RoleModel.findOne({ name: "user" });
        if (!role)
            throw new Error("User role not found. Please seed roles first.");
        const hashed = await bcryptjs_1.default.hash(password, 10);
        const user = await user_model_1.UserModel.create({
            name,
            email,
            password: hashed,
            profilePic, // Add uploaded profile image URL here
            roleId: role._id,
            verified: false
        });
        // ✅ Send OTP Email using helper
        await (0, EmailVerify_1.sendEmailVerificationOTP)(user);
        // const accessToken = generateAccessToken(user._id.toString());
        // const refreshToken = generateRefreshToken(user._id.toString());
        return { user, message: "OTP sent to your email. Please verify your account to login." };
    }
    // Verify OTP
    async verifyOtp(email, otp) {
        const user = await user_model_1.UserModel.findOne({ email });
        if (!user)
            throw new Error("User not found");
        const otpRecord = await otp_model_1.OtpModel.findOne({ userId: user._id, otp });
        if (!otpRecord)
            throw new Error("Invalid or expired OTP");
        // ✅ Mark user as verified
        user.verified = true;
        await user.save();
        // Delete used OTP
        await otp_model_1.OtpModel.deleteMany({ userId: user._id });
        return { message: "Email verified successfully. You can now log in." };
    }
    // Login
    async login(email, password) {
        const user = await user_model_1.UserModel.findOne({ email });
        if (!user)
            throw new Error("Invalid credentials");
        if (!user.verified)
            throw new Error("Email not verified. Please verify OTP first.");
        const isMatch = await bcryptjs_1.default.compare(password, user.password);
        if (!isMatch)
            throw new Error("Invalid credentials");
        const accessToken = (0, Jwt_1.generateAccessToken)(user._id.toString());
        const refreshToken = (0, Jwt_1.generateRefreshToken)(user._id.toString());
        return { user, accessToken, refreshToken };
    }
    // Logout (just delete refresh token on client / DB if stored)
    async logout() {
        return { message: "Logged out successfully" };
    }
    async refreshAccessToken(refreshToken) {
        try {
            if (!refreshToken)
                throw new Error("No refresh token provided");
            // ✅ Verify the refresh token
            const decoded = jsonwebtoken_1.default.verify(refreshToken, process.env.REFRESH_SECRET);
            // ✅ Find the user
            const user = await user_model_1.UserModel.findById(decoded.userId);
            if (!user)
                throw new Error("User not found");
            // ✅ Generate a new access token
            const newAccessToken = (0, Jwt_1.generateAccessToken)(user._id.toString());
            return {
                accessToken: newAccessToken,
                user: {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    roleId: user.roleId,
                    profilePic: user.profilePic,
                },
            };
        }
        catch (error) {
            throw new Error("Invalid or expired refresh token");
        }
    }
}
;
const authRepository = new AuthRepository();
exports.authRepository = authRepository;
