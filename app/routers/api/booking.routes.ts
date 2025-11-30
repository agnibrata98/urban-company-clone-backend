import express from "express";
import { bookingController } from "../../controllers/api/booking.controller";
import { verifyUserRoleToken } from "../../middleware/VerifyUserRoleToken";

const bookingRouter = express.Router();

// ✅ Create booking (only accessible to logged-in users)
bookingRouter.post(
  "/:serviceId/book",
  verifyUserRoleToken("user"), // or "Customer" depending on your role naming
  bookingController.createBooking
);

// ✅ Get all bookings for current user
bookingRouter.get(
  "/bookings",
  verifyUserRoleToken("user"),
  bookingController.getUserBookings
);

// ✅ Get single booking by ID
bookingRouter.get(
  "/bookings/:id",
  verifyUserRoleToken("user"),
  bookingController.getBookingById
);

export {bookingRouter};
