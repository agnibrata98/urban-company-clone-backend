"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.authController = void 0;
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const user_model_1 = require("../../models/user.model");
const role_model_1 = require("../../models/role.model");
class AuthController {
    async checkAuth(req, res, next) {
        try {
            const user = req.session.user;
            // ✅ Step 1: Ensure session exists
            if (!user) {
                return res.redirect("/auth/login");
            }
            const { role } = user;
            // ✅ Step 2: Role-based route protection
            if (role === "admin") {
                // Allow admin pages only for admin
                if (req.originalUrl.startsWith("/admin")) {
                    return next();
                }
                else {
                    return res.redirect("/admin/login");
                }
            }
            if (role === "technician") {
                // Allow technician pages only for technician
                if (req.originalUrl.startsWith("/technician")) {
                    return next();
                }
                else {
                    return res.redirect("/auth/technician-login");
                }
            }
            // Step 3: Invalid role
            req.session.destroy(() => {
                res.redirect("/auth/login");
            });
        }
        catch (error) {
            console.error("💥 Auth check failed:", error);
            return res.redirect("/auth/login");
        }
    }
    async getTechnicianRegisterPage(req, res) {
        try {
            res.render("technician/technician-register", {
                title: "Technician Register",
                success_technician_register_page: req.flash("success_technician_register_page"),
                error_technician_register_page: req.flash("error_technician_register_page"),
                validation_error_technician_register: req.flash("validation_error_technician_register"),
            });
        }
        catch (error) {
            console.log(error);
            req.flash("error_technician_register_page", "Unable to load registration page");
        }
    }
    async getTechnicianLoginPage(req, res) {
        try {
            res.render("technician/technician-login", {
                title: "Techncian Login Page",
                success_technician_login_page: req.flash("success_technician_login_page"),
                error_technician_login_page: req.flash("error_technician_login_page"),
            });
        }
        catch (error) {
            console.log(error);
            req.flash("error_technician_login_page", "Unable to load login page");
            res.redirect("/auth/technician-login");
        }
    }
    //  Handle Technician Registration Submission
    async registerTechnician(req, res) {
        try {
            console.log("🧾 Incoming Body:", req.body);
            // ✅ Step 1: Validate Input
            const { error } = user_model_1.TechnicianRegisterValidate.validate(req.body, {
                abortEarly: false
            });
            if (error) {
                const messages = error.details.map(d => d.message);
                req.flash("validation_error_technician_register", messages.join(", "));
                return res.redirect("/auth/technician-register");
            }
            // ✅ Step 2: Find Technician Role
            console.log("🧩 Step 1: Finding Technician role...");
            const technicianRole = await role_model_1.RoleModel.findOne({ name: "technician" });
            if (!technicianRole) {
                req.flash("error_technician_role_not_found", "Technician role not found. Contact admin.");
                return res.redirect("/auth/technician-register");
            }
            // ✅ Step 3: Check Existing Email
            console.log("🧩 Step 2: Checking for existing email...");
            const existingUser = await user_model_1.UserModel.findOne({ email: req.body.email });
            if (existingUser) {
                req.flash("error_technician_email_exists", "Email already registered.");
                return res.redirect("/auth/technician-register");
            }
            // ✅ Step 4: Hash Password
            console.log("🧩 Step 3: Hashing password...");
            const hashedPassword = await bcryptjs_1.default.hash(req.body.password, 10);
            // ✅ Step 5: Create Technician User
            console.log("🧩 Step 4: Creating technician user...");
            const newUser = await user_model_1.UserModel.create({
                name: req.body.name,
                email: req.body.email,
                password: hashedPassword,
                roleId: technicianRole._id,
                verified: false,
                availability: true
            });
            console.log("✅ Step 5: User created successfully:", newUser._id);
            req.flash("success_technician_register", "Technician account created successfully. You can now log in.");
            return res.redirect("/auth/technician-login");
        }
        catch (err) {
            req.flash("error_technician_register", err.message || "Registration failed");
            console.log(err);
            return res.redirect("/auth/technician-register");
        }
    }
    // Handle Technician Login
    async loginTechnician(req, res) {
        try {
            const { email, password } = req.body;
            console.log("🧾 Login Body:", req.body);
            if (!email || !password) {
                req.flash("error_technician_login_missing_fields", "Email and password are required");
                return res.redirect("/auth/technician-login");
            }
            // ✅ Step 1: Find technician role
            const technicianRole = await role_model_1.RoleModel.findOne({ name: "technician" });
            if (!technicianRole) {
                req.flash("error_technician_role_not_found_login", "Technician role not found");
                return res.redirect("/auth/technician-login");
            }
            // ✅ Step 2: Check if user exists with this role
            const user = await user_model_1.UserModel.findOne({
                email,
                roleId: technicianRole._id
            });
            if (!user) {
                req.flash("error_technician_not_found", "No technician found with this email");
                return res.redirect("/auth/technician-login");
            }
            // ✅ Step 4: Check if technician is approved by admin
            if (!user.verified) {
                req.flash("error_technician_not_verified", "Your account is pending approval by the admin. Please wait until your registration is approved.");
                return res.redirect("/auth/technician-login");
            }
            // ✅ Step 3: Check password
            const isMatch = await bcryptjs_1.default.compare(password, user.password);
            if (!isMatch) {
                req.flash("error_technician_wrong_password", "Incorrect password");
                return res.redirect("/auth/technician-login");
            }
            const accessSecret = process.env.ACCESS_SECRET || "your_access_secret";
            const refreshSecret = process.env.REFRESH_SECRET || "your_refresh_secret";
            // ✅ Step 4: Generate Tokens
            const accessToken = jsonwebtoken_1.default.sign({
                id: user._id,
                role: "technician",
                name: user.name,
                email: user.email
            }, accessSecret, {
                expiresIn: process.env
                    .ACCESS_TOKEN_EXPIRES || "15m"
            });
            const refreshToken = jsonwebtoken_1.default.sign({
                id: user._id,
                role: "technician",
                name: user.name,
                email: user.email
            }, refreshSecret, {
                expiresIn: process.env
                    .REFRESH_TOKEN_EXPIRES || "7d"
            });
            // ✅ Step 5: Store tokens in cookies
            res.cookie("technicianAccessToken", accessToken, {
                httpOnly: true,
                secure: false, // ❗ Set true in production (HTTPS)
                maxAge: 15 * 60 * 1000
            });
            res.cookie("technicianRefreshToken", refreshToken, {
                httpOnly: true,
                secure: false,
                maxAge: 7 * 24 * 60 * 60 * 1000
            });
            console.log("✅ Technician logged in:", user.email);
            req.flash("success_technician_login", `Welcome back, ${user.name}!`);
            return res.redirect("/technician/dashboard");
        }
        catch (error) {
            console.error("💥 Login Error:", error);
            req.flash("error_technician_login", "Login failed. Please try again.");
            return res.redirect("/auth/technician-login");
        }
    }
    async getAdminLoginPage(req, res) {
        try {
            res.render("admin/admin-login", {
                title: "Admin Login",
                success_admin_login_page: req.flash("success_admin_login_page"),
                error_admin_login_page: req.flash("error_admin_login_page"),
            });
        }
        catch (error) {
            console.log(error);
            req.flash("error_admin_login_page", "Unable to load login page");
            res.redirect("/auth/admin-login");
        }
    }
    async loginAdmin(req, res) {
        try {
            const { email, password } = req.body;
            console.log("🧾 Login Body:", req.body);
            if (!email || !password) {
                req.flash("error_admin_login_missing_fields", "Email and password are required");
                return res.redirect("/auth/admin-login");
            }
            // ✅ Step 1: Find admin role
            console.log("🧩 Step 1: Finding admin role...");
            const adminRole = await role_model_1.RoleModel.findOne({ name: "admin" });
            if (!adminRole) {
                req.flash("error_admin_role_not_found", "Admin role not found");
                return res.redirect("/auth/admin-login");
            }
            console.log("✅ Found role:", adminRole);
            // ✅ Step 2: Check if user exists with this role
            console.log("🧩 Step 2: Searching user by email and role...");
            const user = await user_model_1.UserModel.findOne({
                email,
                roleId: adminRole._id
            });
            if (!user) {
                req.flash("error_admin_not_found", "No admin found with this email");
                return res.redirect("/auth/admin-login");
            }
            console.log("🔍 User query result:", user);
            // ✅ Step 3: Check password
            console.log("🧩 Step 3: Checking password...");
            const isMatch = await bcryptjs_1.default.compare(password, user.password);
            console.log("🔍 Password match:", isMatch);
            if (!isMatch) {
                req.flash("error_admin_wrong_password", "Incorrect password");
                return res.redirect("/auth/admin-login");
            }
            const accessSecret = process.env.ACCESS_SECRET || "your_access_secret";
            const refreshSecret = process.env.REFRESH_SECRET || "your_refresh_secret";
            console.log("🧩 Step 4: Generating tokens...");
            // ✅ Step 4: Generate Tokens
            const accessToken = jsonwebtoken_1.default.sign({
                id: user._id,
                role: "admin",
                name: user.name,
                email: user.email
            }, accessSecret, {
                expiresIn: process.env
                    .ACCESS_TOKEN_EXPIRES || "15m"
            });
            const refreshToken = jsonwebtoken_1.default.sign({
                id: user._id,
                role: "admin",
                name: user.name,
                email: user.email
            }, refreshSecret, {
                expiresIn: process.env
                    .REFRESH_TOKEN_EXPIRES || "7d"
            });
            console.log("✅ Tokens created successfully");
            // ✅ Step 5: Store tokens in cookies
            res.cookie("adminAccessToken", accessToken, {
                httpOnly: true,
                secure: false, // ❗ Set true in production (HTTPS)
                maxAge: 15 * 60 * 1000
            });
            res.cookie("adminRefreshToken", refreshToken, {
                httpOnly: true,
                secure: false,
                maxAge: 7 * 24 * 60 * 60 * 1000
            });
            console.log("✅ Admin logged in:", user.email);
            req.flash("success_admin_login", `Welcome back, ${user.name}!`);
            return res.redirect("/admin/admin-dashboard");
        }
        catch (error) {
            console.log(error);
            req.flash("error_admin_login", "Login failed. Please try again.");
            return res.redirect('/auth/admin-login');
        }
    }
}
exports.authController = new AuthController();
