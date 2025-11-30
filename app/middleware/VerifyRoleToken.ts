import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import dotenv from "dotenv";

dotenv.config();

// Extend Express Request to include user
declare module "express-serve-static-core" {
  interface Request {
    user?: JwtPayload | string;
  }
}

/**
 * Middleware factory to verify JWT based on user role (admin / technician)
 */
export function verifyRoleToken(role: "admin" | "technician") {
  return (req: Request, res: Response, next: NextFunction) => {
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
      const decoded = jwt.verify(token, secret) as JwtPayload;

      // ✅ Ensure the token matches the intended role
      if (!decoded || decoded.role !== role) {
        req.flash("error", "Unauthorized access.");
        return res.redirect(`/auth/${role}-login`);
      }

      // ✅ Attach user info to request
      req.user = decoded;
      return next();
    } catch (err: any) {
      console.error("💥 Token verification error:", err.message);
      req.flash("error", "Invalid or expired token. Please log in again.");
      return res.redirect(`/auth/${role}-login`);
    }
  };
}
