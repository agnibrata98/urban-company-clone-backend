import express from "express";
import { serviceController } from "../../controllers/ejs/service.controller";
import { verifyRoleToken } from "../../middleware/VerifyRoleToken";

const serviceRouter = express.Router();

// ✅ Protect all admin service routes
serviceRouter.get("/create-service", verifyRoleToken('admin'), serviceController.getCreateServicePage);
serviceRouter.post("/create-service/submit", verifyRoleToken('admin'), serviceController.createService);

serviceRouter.get("/services", verifyRoleToken('admin'), serviceController.getAllServices);

serviceRouter.get("/edit-service/:id", verifyRoleToken('admin'), serviceController.getEditServicePage);
serviceRouter.post("/edit-service/:id", verifyRoleToken('admin'), serviceController.updateService);

serviceRouter.get("/delete-service/:id", verifyRoleToken('admin'), serviceController.deleteService);

export {serviceRouter};
