"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyRoleToken = verifyRoleToken;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
/**
 * Middleware factory to verify JWT based on user role (admin / technician)
 */
function verifyRoleToken(role) {
    return (req, res, next) => {
        try {
            const cookieName = `${role}AccessToken`;
            const token = req.cookies[cookieName];
            if (!token) {
                req.flash("error", "Please log in first.");
                return res.redirect(`/auth/${role}-login`);
            }
            const secret = process.env.ACCESS_SECRET;
            if (!secret) {
                console.error("❌ Missing ACCESS_SECRET in .env");
                req.flash("error", "Server configuration error.");
                return res.redirect(`/auth/${role}-login`);
            }
            // ✅ Verify token
            const decoded = jsonwebtoken_1.default.verify(token, secret);
            // ✅ Ensure the token matches the intended role
            if (!decoded || decoded.role !== role) {
                req.flash("error", "Unauthorized access.");
                return res.redirect(`/auth/${role}-login`);
            }
            // ✅ Attach user info to request
            req.user = decoded;
            return next();
        }
        catch (err) {
            console.error("💥 Token verification error:", err.message);
            req.flash("error", "Invalid or expired token. Please log in again.");
            return res.redirect(`/auth/${role}-login`);
        }
    };
}
