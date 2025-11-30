import express from 'express';
import { adminController } from '../../controllers/ejs/admin.controller';
import { technicianController } from '../../controllers/ejs/technician.controller';
import { verifyRoleToken } from '../../middleware/VerifyRoleToken';
import profileImageUpload from '../../helper/ProfileImageUpload';
import { technicianBookingController } from '../../controllers/ejs/technicianBooking.controller';


const technicianRouter=express.Router()

// get method [get] for getting all courses list
technicianRouter.get('/technician/dashboard', verifyRoleToken('technician'), technicianController.getTechnicianDashboard);
// techncianRouter.post('/create-role/submit', adminController.createRole);

technicianRouter.get("/technicians/profile", verifyRoleToken("technician"), technicianController.getProfile);
technicianRouter.post("/update-profile", verifyRoleToken("technician"), profileImageUpload.single("profilePic"), technicianController.updateProfile);

// Assigned bookings list
technicianRouter.get("/technician/bookings", verifyRoleToken("technician"), technicianBookingController.getAssignedBookings);

// Single booking details
technicianRouter.get("/technician/bookings/:id", verifyRoleToken("technician"), technicianBookingController.getBookingDetails);

// Update booking status
technicianRouter.post("/technician/bookings/:id/status", verifyRoleToken("technician"), technicianBookingController.updateBookingStatus);


export {technicianRouter};