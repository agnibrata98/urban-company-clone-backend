import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { UserModel } from "../models/user.model";
import { RoleModel } from "../models/role.model";

export const verifyUserRoleToken = (roleName: string) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      // 🔹 Extract token from multiple possible sources
      let token =
        (req.cookies && req.cookies.token) ||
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
      const decoded = jwt.verify(
        token as string,
        process.env.ACCESS_SECRET as string
      ) as JwtPayload;

      // 🔹 Get user from DB
      const user = await UserModel.findById(decoded.userId).populate("roleId");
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
      const role = await RoleModel.findById(user.roleId);
      if (!role || role.name !== roleName) {
        return res.status(403).json({
          success: false,
          message: `Access denied. This route is only for ${roleName}s.`,
        });
      }

      // 🔹 Attach user info to request for downstream use
      (req as any).user = {
        id: user._id,
        email: user.email,
        name: user.name,
        role: role.name,
      };

      next();
    } catch (error: any) {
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
