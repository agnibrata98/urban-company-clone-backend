"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyUserRoleToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_model_1 = require("../models/user.model");
const role_model_1 = require("../models/role.model");
const verifyUserRoleToken = (roleName) => {
    return async (req, res, next) => {
        try {
            // 🔹 Extract token from multiple possible sources
            let token = (req.cookies && req.cookies.token) ||
                (req.cookies && req.cookies.accessToken) ||
                (req.body && req.body.token) ||
                (req.query && req.query.token) ||
                req.headers["authorization"] ||
                req.headers["x-access-token"];
            if (!token) {
                return res.status(401).json({
                    success: false,
                    message: "No token provided",
                });
            }
            // 🔹 If token has "Bearer " prefix, remove it
            if (typeof token === "string" && token.startsWith("Bearer ")) {
                token = token.slice(7);
            }
            // 🔹 Verify token
            const decoded = jsonwebtoken_1.default.verify(token, process.env.ACCESS_SECRET);
            // 🔹 Get user from DB
            const user = await user_model_1.UserModel.findById(decoded.userId).populate("roleId");
            if (!user) {
                return res.status(404).json({
                    success: false,
                    message: "User not found",
                });
            }
            // 🔹 Ensure email is verified
            if (!user.verified) {
                return res.status(403).json({
                    success: false,
                    message: "Email not verified. Please verify your account.",
                });
            }
            // 🔹 Fetch user's role and compare with required role
            const role = await role_model_1.RoleModel.findById(user.roleId);
            if (!role || role.name !== roleName) {
                return res.status(403).json({
                    success: false,
                    message: `Access denied. This route is only for ${roleName}s.`,
                });
            }
            // 🔹 Attach user info to request for downstream use
            req.user = {
                id: user._id,
                email: user.email,
                name: user.name,
                role: role.name,
            };
            next();
        }
        catch (error) {
            console.error("❌ Auth Middleware Error:", error.message);
            if (error.name === "TokenExpiredError") {
                return res.status(401).json({
                    success: false,
                    message: "Token expired. Please refresh or login again.",
                });
            }
            return res.status(401).json({
                success: false,
                message: "Invalid or missing token.",
            });
        }
    };
};
exports.verifyUserRoleToken = verifyUserRoleToken;
