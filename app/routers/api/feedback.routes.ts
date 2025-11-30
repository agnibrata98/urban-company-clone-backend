import { Router } from "express";
import { feedbackController } from "../../controllers/api/feedback.controller";
import { verifyUserRoleToken } from "../../middleware/VerifyUserRoleToken";

const feedbackRouter = Router();

// User must be logged in to give feedback
feedbackRouter.post(
  "/feedback/:bookingId",
  verifyUserRoleToken("user"),
  feedbackController.submitFeedback
);

export { feedbackRouter };
