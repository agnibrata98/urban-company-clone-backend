// app/routers/api/chat.routes.ts
import { Router } from "express";
import { createOrGetChat, getChatById, postMessage } from "../../controllers/api/chat.controller";

const chatRouter = Router();

chatRouter.post("/", createOrGetChat);
chatRouter.get("/:chatId", getChatById);
chatRouter.post("/:chatId/message", postMessage);

export { chatRouter as chatApiRouter };
