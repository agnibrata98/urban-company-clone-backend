// import dotenv from "dotenv";
// dotenv.config();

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

import dotenv from "dotenv";
dotenv.config();

import express, { Request, Response } from "express";
import { createServer } from "http";
import { Server } from "socket.io";
import cors from "cors";
import mongoose from "mongoose";
import session from "express-session";
import flash from "connect-flash";
import cookieParser from "cookie-parser";

import { db } from "./app/config/db";
import { ChatModel } from "./app/models/chat.model";
import { verifyRoleToken } from "./app/middleware/VerifyRoleToken";
import { loadAdminNotifications } from "./app/middleware/LoadAdminNotification";
import { loadNotifications } from "./app/middleware/LoadTechnicianNotification";

// ROUTERS
import { apiAuthRouter } from "./app/routers/api/auth.routes";
import { stripeRouter } from "./app/routers/api/stripe.routes";
import { ejsAuthRouter } from "./app/routers/ejs/auth.routes";
import { adminRouter } from "./app/routers/ejs/admin.routes";
import { technicianRouter } from "./app/routers/ejs/technician.routes";
import { categoryRouter } from "./app/routers/ejs/category.routes";
import { serviceRouter } from "./app/routers/ejs/service.routes";
import { userManagementrouter } from "./app/routers/ejs/userManagement.routes";
import { bookingEjsRouter } from "./app/routers/ejs/bookingEjs.routes";
import { categoryApiRouter } from "./app/routers/api/category.api.routes";
import { serviceApiRouter } from "./app/routers/api/service.api.routes";
import { userAddressRouter } from "./app/routers/api/userAddress.routes";
import { userRouter } from "./app/routers/api/user.routes";
import { bookingRouter } from "./app/routers/api/booking.routes";
import { feedbackRouter } from "./app/routers/api/feedback.routes";
import { UserModel } from "./app/models/user.model";
import { swaggerDocs } from "./app/swagger/swagger";

const app = express();
const PORT = process.env.PORT || 8000;

// ---------------------------------------------------------------
//  MIDDLEWARE
// ---------------------------------------------------------------

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use("/api/stripe/webhook", express.raw({ type: "application/json" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Register Swagger
swaggerDocs(app);


app.use(cookieParser());

app.use(
  session({
    secret: process.env.SESSION_SECRET || "default_secret",
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 86400000 }, // 24H
  })
);

app.use(flash());

// EJS setup
app.set("view engine", "ejs");
app.set("views", "views");

// Static files
app.use(express.static(__dirname + "/public"));

// Admin notifications middleware
app.use("/admin", verifyRoleToken("admin"), loadAdminNotifications);

// Technician notifications middleware
app.use(loadNotifications);

// ---------------------------------------------------------------
//  ROUTES
// ---------------------------------------------------------------

app.use("/api/auth", apiAuthRouter);

app.use("/api/stripe", stripeRouter);

app.use("/auth", ejsAuthRouter);
app.use("/admin", adminRouter);

app.use(technicianRouter);
app.use(categoryRouter);
app.use(serviceRouter);
app.use(userManagementrouter);
app.use(bookingEjsRouter);

app.use("/api/category", categoryApiRouter);
app.use("/api/service", serviceApiRouter);
app.use("/api", userAddressRouter);
app.use("/api/user", userRouter);
app.use("/api", bookingRouter);
app.use("/api", feedbackRouter);

// ---------------------------------------------------------------
//  CHAT API (ADMIN + USER)
// ---------------------------------------------------------------

// Start or get chat
app.post("/api/chat/start", async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;

  const admin = await UserModel.findOne({ isSupportAdmin: true });
  if (!admin) return res.status(500).json({ message: "No support admin found" });

  let chat = await ChatModel.findOne({
    participants: { $all: [userId, admin._id.toString()] },
    isSupportChat: true,
  });

  if (!chat) {
    chat = await ChatModel.create({
      participants: [
        new mongoose.Types.ObjectId(userId),
        new mongoose.Types.ObjectId(admin._id),
      ],
      isSupportChat: true,
    });
  }

  res.json(chat);
  } catch (error) {
    return res.status(500).json({ message: "Server error", error });
  }
});

// ▶ List chats for admin
app.get("/api/chat/list/admin", async (req: Request, res: Response) => {
  try {
    const { adminId } = req.query;
    const chats = await ChatModel.find({ participants: adminId }).sort({
      updatedAt: -1,
    });
    return res.json(chats);
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
});

// ▶ Fetch messages
app.get("/api/chat/:chatId/messages", async (req: Request, res: Response) => {
  try {
    const chat = await ChatModel.findById(req.params.chatId);
    if (!chat) return res.status(404).json({ message: "Chat not found" });
    return res.json(chat.messages);
  } catch (error) {
    return res.status(500).json({ message: "Server error" });
  }
});

// ---------------------------------------------------------------
//  SOCKET.IO SETUP
// ---------------------------------------------------------------

const httpServer = createServer(app);

const io = new Server(httpServer, {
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
  socket.on(
    "sendMessage",
    async (msg: {
      chatId: string;
      senderId: string;
      receiverId: string;
      message: string;
    }) => {
      try {
        const chat = await ChatModel.findById(msg.chatId);
        if (!chat) return;

        const messageObj = {
          senderId: new mongoose.Types.ObjectId(msg.senderId),
          receiverId: new mongoose.Types.ObjectId(msg.receiverId),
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
      } catch (error) {
        console.log("Message error:", error);
      }
    }
  );

  socket.on("disconnect", () => {
    console.log("Socket disconnected:", socket.id);
  });
});

// ---------------------------------------------------------------
//  START SERVER
// ---------------------------------------------------------------

db.then(() => {
  httpServer.listen(PORT, () =>
    console.log(`Server running on http://localhost:${PORT}`)
  );
});
