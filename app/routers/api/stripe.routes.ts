import express from "express";
import { confirmCheckoutSession, createCheckoutSession, handleStripeWebhook } from "../../controllers/api/stripe.controller";
import { verifyUserRoleToken } from "../../middleware/VerifyUserRoleToken";

const stripeRouter = express.Router();

// Create session (user must be authenticated)
stripeRouter.post("/:serviceId/create-checkout-session", verifyUserRoleToken('user'), createCheckoutSession);

// Fallback confirm (no auth required if we rely on session metadata, but you can protect it)
stripeRouter.post("/confirm", 
    // verifyUserRoleToken('user'), 
    confirmCheckoutSession);

// Webhook — raw body required; mount this route before body parsers or use express.raw for this route.
stripeRouter.post("/webhook", handleStripeWebhook);

export {stripeRouter};
