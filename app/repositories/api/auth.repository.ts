import bcrypt from "bcryptjs";
import { UserModel } from "../../models/user.model";
import { RoleModel } from "../../models/role.model";
import { generateAccessToken, generateRefreshToken } from "../../helper/Jwt";
import { sendEmailVerificationOTP } from "../../helper/EmailVerify";
import { OtpModel } from "../../models/otp.model";
import jwt from "jsonwebtoken";

class AuthRepository {
  // Register
  async register(name: string, email: string, password: string, profilePic: string) {
    const existing = await UserModel.findOne({ email });
    if (existing) throw new Error("Email already exists");

    const role = await RoleModel.findOne({ name: "user" });
    if (!role) throw new Error("User role not found. Please seed roles first.");

    const hashed = await bcrypt.hash(password, 10);

    const user = await UserModel.create({
      name,
      email,
      password: hashed,
      profilePic, // Add uploaded profile image URL here
      roleId: role._id,
      verified: false
    });

    // ✅ Send OTP Email using helper
    await sendEmailVerificationOTP(user);

    // const accessToken = generateAccessToken(user._id.toString());
    // const refreshToken = generateRefreshToken(user._id.toString());

    return { user, message: "OTP sent to your email. Please verify your account to login." };
  }

  // Verify OTP
  async verifyOtp(email: string, otp: string) {
    const user = await UserModel.findOne({ email });
    if (!user) throw new Error("User not found");

    const otpRecord = await OtpModel.findOne({ userId: user._id, otp });
    if (!otpRecord) throw new Error("Invalid or expired OTP");

    // ✅ Mark user as verified
    user.verified = true;
    await user.save();

    // Delete used OTP
    await OtpModel.deleteMany({ userId: user._id });

    return { message: "Email verified successfully. You can now log in." };
  }

  // Login
  async login(email: string, password: string) {
    const user = await UserModel.findOne({ email });
    if (!user) throw new Error("Invalid credentials");
    if (!user.verified) throw new Error("Email not verified. Please verify OTP first.");

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) throw new Error("Invalid credentials");

    const accessToken = generateAccessToken(user._id.toString());
    const refreshToken = generateRefreshToken(user._id.toString());

    return { user, accessToken, refreshToken };
  }

  // Logout (just delete refresh token on client / DB if stored)
  async logout() {
    return { message: "Logged out successfully" };
  }

  async refreshAccessToken(refreshToken: string) {
    try {
      if (!refreshToken) throw new Error("No refresh token provided");

      // ✅ Verify the refresh token
      const decoded = jwt.verify(
        refreshToken,
        process.env.REFRESH_SECRET!
      ) as { userId: string };

      // ✅ Find the user
      const user = await UserModel.findById(decoded.userId);
      if (!user) throw new Error("User not found");

      // ✅ Generate a new access token
      const newAccessToken = generateAccessToken(user._id.toString());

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
    } catch (error) {
      throw new Error("Invalid or expired refresh token");
    }
  }
};


const authRepository = new AuthRepository();

export { authRepository };