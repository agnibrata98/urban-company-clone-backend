"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.serviceRouter = void 0;
const express_1 = __importDefault(require("express"));
const service_controller_1 = require("../../controllers/ejs/service.controller");
const VerifyRoleToken_1 = require("../../middleware/VerifyRoleToken");
const serviceRouter = express_1.default.Router();
exports.serviceRouter = serviceRouter;
// ✅ Protect all admin service routes
serviceRouter.get("/create-service", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), service_controller_1.serviceController.getCreateServicePage);
serviceRouter.post("/create-service/submit", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), service_controller_1.serviceController.createService);
serviceRouter.get("/services", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), service_controller_1.serviceController.getAllServices);
serviceRouter.get("/edit-service/:id", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), service_controller_1.serviceController.getEditServicePage);
serviceRouter.post("/edit-service/:id", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), service_controller_1.serviceController.updateService);
serviceRouter.get("/delete-service/:id", (0, VerifyRoleToken_1.verifyRoleToken)('admin'), service_controller_1.serviceController.deleteService);
