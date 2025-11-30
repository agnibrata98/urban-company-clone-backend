import { transporter } from "../config/emailConfig";


interface PendingBookingEmailProps {
  bookingId: string;
  userName: string;
  serviceName: string;
  bookingDate: string;
  timeSlot: string;
  totalAmount: number;
  address: {
    label: string;
    address: string;
    city: string;
    pincode: string;
  };
}

export async function sendPendingBookingEmail({
  bookingId,
  userName,
  serviceName,
  bookingDate,
  timeSlot,
  totalAmount,
  address,
}: PendingBookingEmailProps) {
  const adminEmail = process.env.ADMIN_EMAIL; // set in .env

  if (!adminEmail) {
    console.error("❌ ADMIN_EMAIL not configured in .env");
    return;
  }

  const htmlBody = `
  <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; padding: 20px; background: #f8f9fb;">
    <div style="max-width: 600px; margin: auto; background: white; border-radius: 8px; box-shadow: 0 3px 6px rgba(0,0,0,0.1);">
      <div style="background-color: #4F46E5; color: white; padding: 16px 20px; border-top-left-radius: 8px; border-top-right-radius: 8px;">
        <h2 style="margin: 0; font-size: 20px;">⚡ Urban Company Clone — Pending Booking Alert</h2>
      </div>

      <div style="padding: 20px;">
        <p>Dear <strong>Admin</strong>,</p>
        <p>A new booking has been created but <strong>no nearby technician</strong> was found for automatic assignment.</p>

        <table style="width:100%; border-collapse: collapse; margin-top: 10px;">
          <tr><td style="padding: 8px; font-weight: bold;">Booking ID:</td><td>${bookingId}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">User:</td><td>${userName}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Service:</td><td>${serviceName}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Date:</td><td>${bookingDate}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Time Slot:</td><td>${timeSlot}</td></tr>
          <tr><td style="padding: 8px; font-weight: bold;">Total Amount:</td><td>₹${totalAmount}</td></tr>
        </table>

        <h4 style="margin-top: 20px;">📍 Booking Address:</h4>
        <p style="margin: 0;">
          ${address.label}, ${address.address}, ${address.city} - ${address.pincode}
        </p>

        <div style="margin-top: 30px;">
          <a href="${process.env.ADMIN_DASHBOARD_URL || "#"}" 
             style="background-color:#4F46E5;color:white;padding:10px 16px;text-decoration:none;border-radius:4px;">
            Assign Technician Now
          </a>
        </div>
      </div>

      <div style="background-color:#f3f4f6;padding:12px;text-align:center;font-size:12px;color:#555;border-bottom-left-radius:8px;border-bottom-right-radius:8px;">
        © ${new Date().getFullYear()} Urban Company Clone. All Rights Reserved.
      </div>
    </div>
  </div>
  `;

  await transporter.sendMail({
    from: `"Urban Company Clone" <${process.env.EMAIL_USER}>`,
    to: adminEmail,
    subject: "🚨 New Pending Booking — Technician Assignment Required",
    html: htmlBody,
  });

  console.log(`📧 Pending booking email sent to admin for booking: ${bookingId}`);
}
