"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingRouter = void 0;
const express_1 = __importDefault(require("express"));
const booking_controller_1 = require("../../controllers/api/booking.controller");
const VerifyUserRoleToken_1 = require("../../middleware/VerifyUserRoleToken");
const bookingRouter = express_1.default.Router();
exports.bookingRouter = bookingRouter;
/**
 * @swagger
 * tags:
 *   name: Bookings
 *   description: APIs for creating and managing user bookings
 */
/**
 * @swagger
 * /{serviceId}/book:
 *   post:
 *     summary: Create a new booking for a service
 *     tags: [Bookings]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: serviceId
 *         required: true
 *         schema:
 *           type: string
 *         description: Service ID for which booking is to be created
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - bookingDate
 *               - timeSlot
 *               - addressId
 *             properties:
 *               bookingDate:
 *                 type: string
 *                 format: date
 *                 example: "2025-02-10"
 *               timeSlot:
 *                 type: string
 *                 example: "10:00 AM - 12:00 PM"
 *               addressId:
 *                 type: string
 *                 example: "675cbf498735b632ff093bc1"
 *     responses:
 *       201:
 *         description: Booking created successfully
 *       400:
 *         description: Invalid request or missing fields
 *       401:
 *         description: Unauthorized or missing token
 */
// ✅ Create booking (only accessible to logged-in users)
bookingRouter.post("/:serviceId/book", (0, VerifyUserRoleToken_1.verifyUserRoleToken)("user"), // or "Customer" depending on your role naming
booking_controller_1.bookingController.createBooking);
/**
 * @swagger
 * /bookings:
 *   get:
 *     summary: Get all bookings for the logged-in user
 *     tags: [Bookings]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: List of user bookings retrieved successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 data:
 *                   type: array
 *                   items:
 *                     type: object
 *                     properties:
 *                       _id:
 *                         type: string
 *                         example: "69253f8686726605e353ff07"
 *                       serviceId:
 *                         type: string
 *                         example: "6913402445b736497f758982"
 *                       bookingDate:
 *                         type: string
 *                         format: date-time
 *                         example: "2025-02-15T10:00:00.000Z"
 *                       timeSlot:
 *                         type: string
 *                         example: "10:00 AM - 12:00 PM"
 *                       status:
 *                         type: string
 *                         example: "pending"
 *       401:
 *         description: Unauthorized or missing token
 */
// ✅ Get all bookings for current user
bookingRouter.get("/bookings", (0, VerifyUserRoleToken_1.verifyUserRoleToken)("user"), booking_controller_1.bookingController.getUserBookings);
/**
 * @swagger
 * /bookings/{id}:
 *   get:
 *     summary: Get a single booking by ID
 *     tags: [Bookings]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         description: Booking ID
 *         required: true
 *         schema:
 *           type: string
 *           example: "69253f8686726605e353ff07"
 *     responses:
 *       200:
 *         description: Booking details fetched successfully
 *       404:
 *         description: Booking not found
 *       401:
 *         description: Unauthorized or missing token
 */
// ✅ Get single booking by ID
bookingRouter.get("/bookings/:id", (0, VerifyUserRoleToken_1.verifyUserRoleToken)("user"), booking_controller_1.bookingController.getBookingById);
