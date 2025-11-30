// app/routers/ejs/booking.routes.ts
import express from "express";
import { verifyRoleToken } from "../../middleware/VerifyRoleToken";
import { bookingEjsController } from "../../controllers/ejs/bookingEjs.controller";

const bookingEjsRouter = express.Router();

// 🟢 View single booking and assign page
bookingEjsRouter.get(
  "/admin/bookings/:id",
  verifyRoleToken("admin"),
  bookingEjsController.getBookingDetails
);

// 🟢 Assign technician POST
bookingEjsRouter.post(
  "/admin/bookings/:id/assign",
  verifyRoleToken("admin"),
  bookingEjsController.assignTechnician
);

export { bookingEjsRouter };
