"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendUserStatusUpdateMail = sendUserStatusUpdateMail;
const emailConfig_1 = require("../config/emailConfig");
async function sendUserStatusUpdateMail({ userEmail, userName, serviceName, bookingId, status, technicianName, }) {
    const feedbackLink = status === "completed"
        ? `<p><strong>We value your experience!</strong></p>
         <p>Please share your feedback here:</p>
         <a href="http://localhost:3000/feedback/${bookingId}" 
            style="padding: 10px 15px; background: #4CAF50; color: white; 
                   text-decoration: none; border-radius: 5px;">
            Give Feedback
         </a>
         <br/><br/>`
        : "";
    const html = `
    <div style="font-family: Arial; padding: 20px;">
      <h2>Booking Status Updated</h2>
      <p>Dear <strong>${userName}</strong>,</p>
      <p>The status of your booking has been updated.</p>

      <h3>Booking Details:</h3>
      <p><strong>Booking ID:</strong> ${bookingId}</p>
      <p><strong>Service:</strong> ${serviceName}</p>
      <p><strong>Updated Status:</strong> ${status.replace("_", " ")}</p>
      <p><strong>Technician:</strong> ${technicianName}</p>

      ${feedbackLink}

      <br/>
      <p>Thank you for choosing our service.</p>
    </div>
  `;
    await emailConfig_1.transporter.sendMail({
        from: process.env.EMAIL_USER,
        to: userEmail,
        subject: `Booking Status Updated to ${status}`,
        html,
    });
    console.log("📧 Status update email sent to user");
}
