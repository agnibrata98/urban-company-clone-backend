"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chatApiRouter = void 0;
// app/routers/api/chat.routes.ts
const express_1 = require("express");
const chat_controller_1 = require("../../controllers/api/chat.controller");
const chatRouter = (0, express_1.Router)();
exports.chatApiRouter = chatRouter;
chatRouter.post("/", chat_controller_1.createOrGetChat);
chatRouter.get("/:chatId", chat_controller_1.getChatById);
chatRouter.post("/:chatId/message", chat_controller_1.postMessage);
