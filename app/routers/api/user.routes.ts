import express from "express";
import { verifyUserRoleToken } from "../../middleware/VerifyUserRoleToken";
import { userController } from "../../controllers/api/user.controller";

const userRouter = express.Router();

// ✅ Add a new address
userRouter.get("/dashboard", verifyUserRoleToken("user"), userController.getUserDashboard);


export {userRouter};
