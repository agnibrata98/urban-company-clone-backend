"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ejsAuthRouter = void 0;
const express_1 = __importDefault(require("express"));
const auth_controller_1 = require("../../controllers/ejs/auth.controller");
const ejsAuthRouter = express_1.default.Router();
exports.ejsAuthRouter = ejsAuthRouter;
// for getting technician register page
ejsAuthRouter.get('/technician-register', auth_controller_1.authController.getTechnicianRegisterPage);
// post method for register new technician
ejsAuthRouter.post('/technician-register/submit', auth_controller_1.authController.registerTechnician);
// get method for techncian login page
ejsAuthRouter.get('/technician-login', auth_controller_1.authController.getTechnicianLoginPage);
//post method for techncian login
ejsAuthRouter.post('/technician-login/submit', auth_controller_1.authController.loginTechnician);
// get method for admin login page
ejsAuthRouter.get('/admin-login', auth_controller_1.authController.getAdminLoginPage);
// post method for admin login
ejsAuthRouter.post('/admin-login/submit', auth_controller_1.authController.loginAdmin);
