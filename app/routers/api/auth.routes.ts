import express from 'express';
import { authController } from '../../controllers/api/auth.controller';
import profileImageUpload from '../../helper/ProfileImageUpload';


const apiAuthRouter=express.Router()

// post method for testing registration api
apiAuthRouter.post('/register', profileImageUpload.single("profilePic"), authController.register);

// for login api
apiAuthRouter.post("/login", authController.login);

// for verify otp
apiAuthRouter.post("/verify-otp", authController.verifyOtp);

// for logout api
apiAuthRouter.post("/logout", authController.logout);

// New route to refresh access token
apiAuthRouter.get("/refresh-token", authController.refreshToken);

// create method [post] for new course
// apiAuthRouter.post('/create-course', verifyUserRoleToken(["admin"]), courseController.createNewCourse);

// // put method for updating existing course
// apiAuthRouter.put("/:courseId", verifyUserRoleToken(["admin"]), courseController.updateCourse);

// // for deleting existing course
// apiAuthRouter.delete("/:courseId", verifyUserRoleToken(["admin"]), courseController.deleteCourse);

// // Fetch all courses with batch-wise enrollments (Admin only)
// apiAuthRouter.get("/courses-with-batch-enrollments", verifyUserRoleToken(["admin"]), courseController.getCoursesWithBatchWiseEnrollment);

export {apiAuthRouter};