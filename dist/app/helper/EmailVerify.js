"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmailVerificationOTP = void 0;
const emailConfig_1 = require("../config/emailConfig");
const otp_model_1 = require("../models/otp.model");
/**
 * Sends an email with OTP for user email verification.
 * @param user - The user document object.
 * @returns The generated OTP.
 */
const sendEmailVerificationOTP = async (user) => {
    try {
        // Generate 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();
        // Save OTP in DB (expires in 5 minutes)
        await new otp_model_1.OtpModel({ userId: user._id, otp }).save();
        // ✅ Email content
        const htmlContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; border: 1px solid #e0e0e0; padding: 20px; border-radius: 10px; background-color: #f9f9f9;">
          <div style="text-align: center; margin-bottom: 20px;">
          <h1 style="color: #333;">Verify Your Email</h1>
          </div>

          <p>Hi <strong>${user.name}</strong>,</p>

          <p>Thank you for signing up with Urban Company Clone! Please use the following one-time password (OTP) to verify your email address:</p>

          <div style="text-align: center; margin: 30px 0;">
          <span style="font-size: 28px; font-weight: bold; color: #ffffff; background-color: #007bff; padding: 15px 30px; border-radius: 8px; letter-spacing: 2px;">
              ${otp}
          </span>
          </div>

          <p style="color: #555;">This OTP is valid for <strong>5 minutes</strong>. Please do not share it with anyone. If you did not request this OTP, please ignore this email.</p>

          <hr style="margin: 30px 0; border: none; border-top: 1px solid #e0e0e0;" />

          <p style="font-size: 12px; color: #888;">&copy; ${new Date().getFullYear()} Urban Company Clone. All rights reserved.</p>
      </div>
    `;
        // ✅ Send email
        await emailConfig_1.transporter.sendMail({
            from: process.env.EMAIL_FROM,
            to: user.email,
            subject: "OTP - Verify your Urban Company Clone account",
            html: htmlContent,
        });
        return otp;
    }
    catch (error) {
        console.error("❌ Error sending OTP email:", error);
        throw new Error("Failed to send OTP email");
    }
};
exports.sendEmailVerificationOTP = sendEmailVerificationOTP;
