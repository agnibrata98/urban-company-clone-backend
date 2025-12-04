"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.technicianRouter = void 0;
const express_1 = __importDefault(require("express"));
const technician_controller_1 = require("../../controllers/ejs/technician.controller");
const VerifyRoleToken_1 = require("../../middleware/VerifyRoleToken");
const ProfileImageUpload_1 = __importDefault(require("../../helper/ProfileImageUpload"));
const technicianBooking_controller_1 = require("../../controllers/ejs/technicianBooking.controller");
const technicianRouter = express_1.default.Router();
exports.technicianRouter = technicianRouter;
// get method [get] for getting all courses list
technicianRouter.get('/technician/dashboard', (0, VerifyRoleToken_1.verifyRoleToken)('technician'), technician_controller_1.technicianController.getTechnicianDashboard);
// techncianRouter.post('/create-role/submit', adminController.createRole);
technicianRouter.get("/technicians/profile", (0, VerifyRoleToken_1.verifyRoleToken)("technician"), technician_controller_1.technicianController.getProfile);
technicianRouter.post("/update-profile", (0, VerifyRoleToken_1.verifyRoleToken)("technician"), ProfileImageUpload_1.default.single("profilePic"), technician_controller_1.technicianController.updateProfile);
// Assigned bookings list
technicianRouter.get("/technician/bookings", (0, VerifyRoleToken_1.verifyRoleToken)("technician"), technicianBooking_controller_1.technicianBookingController.getAssignedBookings);
// Single booking details
technicianRouter.get("/technician/bookings/:id", (0, VerifyRoleToken_1.verifyRoleToken)("technician"), technicianBooking_controller_1.technicianBookingController.getBookingDetails);
// Update booking status
technicianRouter.post("/technician/bookings/:id/status", (0, VerifyRoleToken_1.verifyRoleToken)("technician"), technicianBooking_controller_1.technicianBookingController.updateBookingStatus);
