import { Request, Response } from "express";
import { authRepository } from "../../repositories/api/auth.repository";

class AuthController {
  async register(req: Request, res: Response) {
    try {
      const { name, email, password } = req.body;
      const profilePic = (req.file as any)?.path || ""; // ✅ Cloudinary image URL

      const result = await authRepository.register(name, email, password, profilePic);

      res.status(201).json({
        success: true,
        // message: "User registered successfully",
        ...result
      });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  }

  async verifyOtp(req: Request, res: Response) {
    try {
      const { email, otp } = req.body;
      const result = await authRepository.verifyOtp(email, otp);
      res.status(200).json({ success: true, ...result });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  }

  async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;
      const { user, accessToken, refreshToken } = await authRepository.login(email, password);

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
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  }

  async logout(req: Request, res: Response) {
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
      const result = await authRepository.logout();

      res.status(200).json({ success: true, ...result });
    } catch (err: any) {
      res.status(400).json({ success: false, message: err.message });
    }
  }

  async refreshToken(req: Request, res: Response) {
    try {
      const refreshToken = req.cookies.refreshToken;
      const result = await authRepository.refreshAccessToken(refreshToken);

      res.status(200).json({
        success: true,
        message: "New access token generated successfully",
        accessToken: result.accessToken,
        user: result.user,
      });
    } catch (err: any) {
      res
        .status(401)
        .json({ success: false, message: err.message || "Unauthorized" });
    }
  }
}

export const authController = new AuthController();
