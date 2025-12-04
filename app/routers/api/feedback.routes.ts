import { Router } from "express";
import { feedbackController } from "../../controllers/api/feedback.controller";
import { verifyUserRoleToken } from "../../middleware/VerifyUserRoleToken";

const feedbackRouter = Router();

/**
 * @swagger
 * tags:
 *   name: Feedback
 *   description: APIs for submitting feedback & ratings
 */


/**
 * @swagger
 * /feedback/{bookingId}:
 *   post:
 *     summary: Submit feedback for a completed booking
 *     tags: [Feedback]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: bookingId
 *         required: true
 *         schema:
 *           type: string
 *           example: "69253f8686726605e353ff07"
 *         description: Booking ID for which feedback is being submitted
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - rating
 *               - comment
 *             properties:
 *               rating:
 *                 type: number
 *                 minimum: 1
 *                 maximum: 5
 *                 example: 4
 *               comment:
 *                 type: string
 *                 example: "Technician was professional and resolved the issue quickly."
 *     responses:
 *       201:
 *         description: Feedback submitted successfully
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                   example: true
 *                 message:
 *                   type: string
 *                   example: Feedback submitted successfully
 *       400:
 *         description: Invalid booking or missing feedback fields
 *       401:
 *         description: Unauthorized or expired token
 *       404:
 *         description: Booking not found
 */

// User must be logged in to give feedback
feedbackRouter.post(
  "/feedback/:bookingId",
  verifyUserRoleToken("user"),
  feedbackController.submitFeedback
);

export { feedbackRouter };
