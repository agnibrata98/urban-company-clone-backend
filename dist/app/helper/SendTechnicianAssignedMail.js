"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendTechnicianAssignedMail = sendTechnicianAssignedMail;
const dotenv_1 = __importDefault(require("dotenv"));
const emailConfig_1 = require("../config/emailConfig");
dotenv_1.default.config();
async function sendTechnicianAssignedMail({ technicianEmail, technicianName, bookingId, userName, serviceName, bookingDate, timeSlot, totalAmount, address, }) {
    try {
        const mailOptions = {
            from: `"Home Service Platform" <${process.env.EMAIL_USER}>`,
            to: technicianEmail,
            subject: "🧾 New Booking Assigned to You!",
            html: `
      <div style="font-family: Arial, sans-serif; background-color: #f9fafb; padding: 30px;">
        <div style="max-width: 600px; background: #ffffff; margin: auto; border-radius: 10px; overflow: hidden; box-shadow: 0 4px 12px rgba(0,0,0,0.1);">
          
          <div style="background-color: #007bff; padding: 16px 24px; color: white;">
            <h2 style="margin: 0;">New Booking Assigned</h2>
          </div>

          <div style="padding: 24px;">
            <p>Dear <strong>${technicianName}</strong>,</p>
            <p>
              You’ve been assigned a new booking. Please review the details below:
            </p>

            <table style="width: 100%; border-collapse: collapse; margin-top: 10px;">
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Booking ID:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #eee;">${bookingId}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Customer:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #eee;">${userName}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Service:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #eee;">${serviceName}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Date:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #eee;">${bookingDate}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Time Slot:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #eee;">${timeSlot}</td>
              </tr>
              <tr>
                <td style="padding: 8px; border-bottom: 1px solid #eee;"><strong>Total Amount:</strong></td>
                <td style="padding: 8px; border-bottom: 1px solid #eee;">₹${totalAmount}</td>
              </tr>
            </table>

            <h4 style="margin-top: 20px; color: #007bff;">Customer Address</h4>
            <p style="margin: 4px 0;"><strong>${address.label}</strong></p>
            <p style="margin: 4px 0;">${address.address}</p>
            <p style="margin: 4px 0;">${address.city} - ${address.pincode}</p>

            <div style="margin-top: 25px; text-align: center;">
              <a href="${process.env.BASE_URL || "http://localhost:8000"}/technician/bookings/${bookingId}" 
                 style="background-color: #007bff; color: white; text-decoration: none; padding: 12px 20px; border-radius: 6px; display: inline-block; font-weight: bold;">
                View Booking
              </a>
            </div>

            <p style="margin-top: 30px; color: #555;">
              Please make sure to confirm the booking at your earliest convenience.
            </p>

            <p style="margin-top: 10px;">Thank you,<br><strong>Home Service Platform</strong></p>
          </div>
          
          <div style="background-color: #f1f1f1; padding: 12px; text-align: center; font-size: 12px; color: #888;">
            © ${new Date().getFullYear()} Home Service Platform. All rights reserved.
          </div>
        </div>
      </div>
      `,
        };
        await emailConfig_1.transporter.sendMail(mailOptions);
        console.log(`📧 Technician assigned mail sent to ${technicianEmail}`);
    }
    catch (error) {
        console.error("❌ Error sending technician mail:", error.message);
    }
}
