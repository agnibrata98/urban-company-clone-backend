"use strict";
// import dotenv from "dotenv";
// dotenv.config();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// import express from "express";
// import { db } from "./app/config/db";
// import cors from "cors";
// import session from 'express-session';
// import flash from 'connect-flash';
// import cookieParser from "cookie-parser";
// import { loadAdminNotifications } from "./app/middleware/LoadAdminNotification";
// import { verifyRoleToken } from "./app/middleware/VerifyRoleToken";
// import { createServer } from "http";
// import { Server } from "socket.io";
// import chatSocket from "./sockets/chatSocket";
// const app = express();
// const port = process.env.PORT || 8000;
// app.use(
//   cors({
//     origin: "http://localhost:3000", // your frontend's URL
//     credentials: true // if you use cookies or auth headers
//   })
// );
// // For webhook we need raw body. We'll mount raw middleware only on /api/stripe/webhook
// app.use("/api/stripe/webhook", express.raw({ type: "application/json" }));
// app.use(express.json());
// app.use(express.urlencoded({ extended: true })); 
// app.use(cookieParser());
// app.use(session({
//     secret: process.env.SESSION_SECRET || 'your_session_secret_key',
//     resave: false,
//     saveUninitialized: true,
//     cookie: { 
//         maxAge: 1000 * 60 * 60 * 24 // 24 hours
//      } 
// }));
// app.use(flash());
// app.set("view engine", "ejs");
// app.set("views", "views");
// app.use(express.static(__dirname + "/public"));
// app.use((req, res, next) => {
//   res.locals.navNotifications = res.locals.navNotifications || [];
//   res.locals.unreadCount = res.locals.unreadCount || 0;
//   next();
// });
// app.use("/admin", verifyRoleToken("admin"), loadAdminNotifications);
// import { loadNotifications } from "./app/middleware/LoadTechnicianNotification";
// app.use(loadNotifications);
// import { apiAuthRouter } from "./app/routers/api/auth.routes";
// app.use("/api/auth", apiAuthRouter);
// // mount other routes
// import { stripeRouter } from "./app/routers/api/stripe.routes";
// app.use("/api/stripe", stripeRouter);
// import { ejsAuthRouter } from "./app/routers/ejs/auth.routes";
// app.use("/auth", ejsAuthRouter);
// import { adminRouter } from "./app/routers/ejs/admin.routes";
// app.use("/admin", adminRouter);
// import { technicianRouter } from './app/routers/ejs/technician.routes';
// app.use(technicianRouter);
// import { categoryRouter } from './app/routers/ejs/category.routes';
// app.use(categoryRouter);
// import { serviceRouter } from './app/routers/ejs/service.routes';
// app.use(serviceRouter);
// import { userManagementrouter } from './app/routers/ejs/userManagement.routes';
// app.use(userManagementrouter);
// import { bookingEjsRouter } from './app/routers/ejs/bookingEjs.routes';
// app.use(bookingEjsRouter);
// import { categoryApiRouter } from './app/routers/api/category.api.routes';
// app.use('/api/category', categoryApiRouter);
// import { serviceApiRouter } from './app/routers/api/service.api.routes';
// app.use('/api/service', serviceApiRouter);
// import { userAddressRouter } from './app/routers/api/userAddress.routes';
// app.use('/api', userAddressRouter);
// import { userRouter } from './app/routers/api/user.routes';
// app.use('/api/user', userRouter);
// import { bookingRouter } from './app/routers/api/booking.routes';
// app.use('/api', bookingRouter);
// import { feedbackRouter } from './app/routers/api/feedback.routes';
// app.use('/api', feedbackRouter);
// // import { chatApiRouter } from "./app/routers/api/chat.routes";
// // app.use("/api/chats", chatApiRouter);
// // -----------------------------------Chat system---------------
// // ------------------- CHAT SYSTEM (clean + TypeScript) ------------------- //
// import mongoose from "mongoose";
// import { Request, Response } from "express";
// import { ChatModel } from "./app/models/chat.model";
// // ------------------- CHAT API ROUTES ------------------- //
// // Start or get existing chat
// app.post("/api/chat/start", async (req: Request, res: Response) => {
//   try {
//     const { userId, adminId } = req.body;
//     let chat = await ChatModel.findOne({
//       participants: { $all: [userId, adminId] },
//       isSupportChat: true
//     });
//     if (!chat) {
//       chat = await ChatModel.create({
//         participants: [userId, adminId],
//         isSupportChat: true
//       });
//     }
//     return res.json(chat);
//   } catch (error) {
//     return res.status(500).json({ message: "Server error", error });
//   }
// });
// // Fetch all messages for chat
// app.get("/api/chat/:chatId/messages", async (req: Request, res: Response) => {
//   try {
//     const chat = await ChatModel.findById(req.params.chatId);
//     if (!chat) return res.status(404).json({ message: "Chat not found" });
//     return res.json(chat.messages);
//   } catch (error) {
//     return res.status(500).json({ message: "Server error" });
//   }
// });
// // List chats for admin
// app.get("/api/chat/list/admin", async (req: Request, res: Response) => {
//   try {
//     const { adminId } = req.query;
//     const chats = await ChatModel.find({
//       participants: adminId
//     }).sort({ updatedAt: -1 });
//     return res.json(chats);
//   } catch (error) {
//     return res.status(500).json({ message: "Server error" });
//   }
// });
// // ------------------- SOCKET.IO SETUP ------------------- //
// const httpServer = createServer(app);
// const io = new Server(httpServer, {
//   cors: {
//     origin: "http://localhost:3000",
//     credentials: true,
//   },
// });
// // Real-time chat
// io.on("connection", (socket) => {
//   console.log("Socket connected:", socket.id);
//   // Join a specific chat room
//   socket.on("join", (data: { chatId: string; userId: string }) => {
//     socket.join(data.chatId);
//     socket.data.userId = data.userId;
//   });
//   // Send a message
//   socket.on(
//     "sendMessage",
//     async (msg: {
//       chatId: string;
//       senderId: string;
//       receiverId: string;
//       message: string;
//     }) => {
//       try {
//         const chat = await ChatModel.findById(msg.chatId);
//         if (!chat) return;
//         const messageObj = {
//           senderId: new mongoose.Types.ObjectId(msg.senderId),
//           receiverId: new mongoose.Types.ObjectId(msg.receiverId),
//           message: msg.message,
//           type: "text",
//           createdAt: new Date(),
//         };
//         chat.messages.push(messageObj);
//         await chat.save();
//         io.to(msg.chatId).emit("message", messageObj);
//       } catch (error) {
//         console.log("Message error:", error);
//       }
//     }
//   );
//   socket.on("disconnect", () => {
//     console.log("Socket disconnected:", socket.id);
//   });
// });
// // -----------------------------------chat system---------------
// db.then(() => {
//   // app.listen(port, () =>
//   //   console.log(`Server is listening on port http://localhost:${port}`)
//   // );
//   const httpServer = createServer(app);
//   const io = new Server(httpServer, {
//     cors: {
//       origin: "http://localhost:3000",
//       methods: ["GET", "POST"],
//       credentials: true,
//     },
//   });
//   // Initialize chat socket
//   // chatSocket(io);
//   httpServer.listen(port, () => {
//     console.log(`Server is running on http://localhost:${port}`);
//   });
// });
// // admin credential 
// // password = abcd1234
// ---------------------------------------------------------------
//  APP INITIALIZATION
// ---------------------------------------------------------------
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const express_1 = __importDefault(require("express"));
const http_1 = require("http");
const socket_io_1 = require("socket.io");
const cors_1 = __importDefault(require("cors"));
const mongoose_1 = __importDefault(require("mongoose"));
const express_session_1 = __importDefault(require("express-session"));
const connect_flash_1 = __importDefault(require("connect-flash"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const db_1 = require("./app/config/db");
const chat_model_1 = require("./app/models/chat.model");
const VerifyRoleToken_1 = require("./app/middleware/VerifyRoleToken");
const LoadAdminNotification_1 = require("./app/middleware/LoadAdminNotification");
const LoadTechnicianNotification_1 = require("./app/middleware/LoadTechnicianNotification");
// ROUTERS
const auth_routes_1 = require("./app/routers/api/auth.routes");
const stripe_routes_1 = require("./app/routers/api/stripe.routes");
const auth_routes_2 = require("./app/routers/ejs/auth.routes");
const admin_routes_1 = require("./app/routers/ejs/admin.routes");
const technician_routes_1 = require("./app/routers/ejs/technician.routes");
const category_routes_1 = require("./app/routers/ejs/category.routes");
const service_routes_1 = require("./app/routers/ejs/service.routes");
const userManagement_routes_1 = require("./app/routers/ejs/userManagement.routes");
const bookingEjs_routes_1 = require("./app/routers/ejs/bookingEjs.routes");
const category_api_routes_1 = require("./app/routers/api/category.api.routes");
const service_api_routes_1 = require("./app/routers/api/service.api.routes");
const userAddress_routes_1 = require("./app/routers/api/userAddress.routes");
const user_routes_1 = require("./app/routers/api/user.routes");
const booking_routes_1 = require("./app/routers/api/booking.routes");
const feedback_routes_1 = require("./app/routers/api/feedback.routes");
const user_model_1 = require("./app/models/user.model");
const swagger_1 = require("./app/swagger/swagger");
const app = (0, express_1.default)();
const PORT = process.env.PORT || 8000;
// ---------------------------------------------------------------
//  MIDDLEWARE
// ---------------------------------------------------------------
app.use((0, cors_1.default)({
    origin: "http://localhost:3000",
    credentials: true,
}));
app.use("/api/stripe/webhook", express_1.default.raw({ type: "application/json" }));
app.use(express_1.default.json());
app.use(express_1.default.urlencoded({ extended: true }));
// Register Swagger
(0, swagger_1.swaggerDocs)(app);
app.use((0, cookie_parser_1.default)());
app.use((0, express_session_1.default)({
    secret: process.env.SESSION_SECRET || "default_secret",
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 86400000 }, // 24H
}));
app.use((0, connect_flash_1.default)());
// EJS setup
app.set("view engine", "ejs");
app.set("views", "views");
// Static files
app.use(express_1.default.static(__dirname + "/public"));
// Admin notifications middleware
app.use("/admin", (0, VerifyRoleToken_1.verifyRoleToken)("admin"), LoadAdminNotification_1.loadAdminNotifications);
// Technician notifications middleware
app.use(LoadTechnicianNotification_1.loadNotifications);
// ---------------------------------------------------------------
//  ROUTES
// ---------------------------------------------------------------
app.use("/api/auth", auth_routes_1.apiAuthRouter);
app.use("/api/stripe", stripe_routes_1.stripeRouter);
app.use("/auth", auth_routes_2.ejsAuthRouter);
app.use("/admin", admin_routes_1.adminRouter);
app.use(technician_routes_1.technicianRouter);
app.use(category_routes_1.categoryRouter);
app.use(service_routes_1.serviceRouter);
app.use(userManagement_routes_1.userManagementrouter);
app.use(bookingEjs_routes_1.bookingEjsRouter);
app.use("/api/category", category_api_routes_1.categoryApiRouter);
app.use("/api/service", service_api_routes_1.serviceApiRouter);
app.use("/api", userAddress_routes_1.userAddressRouter);
app.use("/api/user", user_routes_1.userRouter);
app.use("/api", booking_routes_1.bookingRouter);
app.use("/api", feedback_routes_1.feedbackRouter);
// ---------------------------------------------------------------
//  CHAT API (ADMIN + USER)
// ---------------------------------------------------------------
// Start or get chat
app.post("/api/chat/start", async (req, res) => {
    try {
        const { userId } = req.body;
        const admin = await user_model_1.UserModel.findOne({ isSupportAdmin: true });
        if (!admin)
            return res.status(500).json({ message: "No support admin found" });
        let chat = await chat_model_1.ChatModel.findOne({
            participants: { $all: [userId, admin._id.toString()] },
            isSupportChat: true,
        });
        if (!chat) {
            chat = await chat_model_1.ChatModel.create({
                participants: [
                    new mongoose_1.default.Types.ObjectId(userId),
                    new mongoose_1.default.Types.ObjectId(admin._id),
                ],
                isSupportChat: true,
            });
        }
        res.json(chat);
    }
    catch (error) {
        return res.status(500).json({ message: "Server error", error });
    }
});
// ▶ List chats for admin
app.get("/api/chat/list/admin", async (req, res) => {
    try {
        const { adminId } = req.query;
        const chats = await chat_model_1.ChatModel.find({ participants: adminId }).sort({
            updatedAt: -1,
        });
        return res.json(chats);
    }
    catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
});
// ▶ Fetch messages
app.get("/api/chat/:chatId/messages", async (req, res) => {
    try {
        const chat = await chat_model_1.ChatModel.findById(req.params.chatId);
        if (!chat)
            return res.status(404).json({ message: "Chat not found" });
        return res.json(chat.messages);
    }
    catch (error) {
        return res.status(500).json({ message: "Server error" });
    }
});
// ---------------------------------------------------------------
//  SOCKET.IO SETUP
// ---------------------------------------------------------------
const httpServer = (0, http_1.createServer)(app);
const io = new socket_io_1.Server(httpServer, {
    cors: {
        origin: "http://localhost:3000",
        credentials: true,
    },
});
io.on("connection", (socket) => {
    console.log("Socket connected:", socket.id);
    // ▶ Join room
    socket.on("join", ({ chatId, userId }) => {
        socket.join(chatId);
        socket.data.userId = userId;
    });
    // ▶ Send message
    socket.on("sendMessage", async (msg) => {
        try {
            const chat = await chat_model_1.ChatModel.findById(msg.chatId);
            if (!chat)
                return;
            const messageObj = {
                senderId: new mongoose_1.default.Types.ObjectId(msg.senderId),
                receiverId: new mongoose_1.default.Types.ObjectId(msg.receiverId),
                message: msg.message,
                type: "text",
                createdAt: new Date(),
            };
            chat.messages.push(messageObj);
            await chat.save();
            io.to(msg.chatId).emit("message", {
                ...messageObj,
                chatId: msg.chatId
            });
        }
        catch (error) {
            console.log("Message error:", error);
        }
    });
    socket.on("disconnect", () => {
        console.log("Socket disconnected:", socket.id);
    });
});
// ---------------------------------------------------------------
//  START SERVER
// ---------------------------------------------------------------
db_1.db.then(() => {
    httpServer.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
});
