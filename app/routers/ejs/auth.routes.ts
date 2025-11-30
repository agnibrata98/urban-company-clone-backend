import express from 'express';
import { authController } from '../../controllers/ejs/auth.controller';


const ejsAuthRouter=express.Router()

// for getting technician register page
ejsAuthRouter.get('/technician-register', authController.getTechnicianRegisterPage);

// post method for register new technician
ejsAuthRouter.post('/technician-register/submit', authController.registerTechnician);

// get method for techncian login page
ejsAuthRouter.get('/technician-login', authController.getTechnicianLoginPage);

//post method for techncian login
ejsAuthRouter.post('/technician-login/submit', authController.loginTechnician);

// get method for admin login page
ejsAuthRouter.get('/admin-login', authController.getAdminLoginPage);

// post method for admin login
ejsAuthRouter.post('/admin-login/submit', authController.loginAdmin);

// for getting login page
// ejsAuthRouter.get('/admin-login', authController.getLoginPage);

// create method [post] for new course
// ejsAuthRouter.post('/create-course', verifyUserRoleToken(["admin"]), courseController.createNewCourse);

// // put method for updating existing course
// ejsAuthRouter.put("/:courseId", verifyUserRoleToken(["admin"]), courseController.updateCourse);

// // for deleting existing course
// ejsAuthRouter.delete("/:courseId", verifyUserRoleToken(["admin"]), courseController.deleteCourse);

// // Fetch all courses with batch-wise enrollments (Admin only)
// ejsAuthRouter.get("/courses-with-batch-enrollments", verifyUserRoleToken(["admin"]), courseController.getCoursesWithBatchWiseEnrollment);

export {ejsAuthRouter};