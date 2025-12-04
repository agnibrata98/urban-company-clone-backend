"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bookingEjsRouter = void 0;
// app/routers/ejs/booking.routes.ts
const express_1 = __importDefault(require("express"));
const VerifyRoleToken_1 = require("../../middleware/VerifyRoleToken");
const bookingEjs_controller_1 = require("../../controllers/ejs/bookingEjs.controller");
const bookingEjsRouter = express_1.default.Router();
exports.bookingEjsRouter = bookingEjsRouter;
// 🟢 View single booking and assign page
bookingEjsRouter.get("/admin/bookings/:id", (0, VerifyRoleToken_1.verifyRoleToken)("admin"), bookingEjs_controller_1.bookingEjsController.getBookingDetails);
// 🟢 Assign technician POST
bookingEjsRouter.post("/admin/bookings/:id/assign", (0, VerifyRoleToken_1.verifyRoleToken)("admin"), bookingEjs_controller_1.bookingEjsController.assignTechnician);
