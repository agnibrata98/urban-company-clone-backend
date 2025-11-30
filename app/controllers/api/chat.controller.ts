// app/controllers/chat.controller.ts
import { Request, Response } from "express";
import { Types } from "mongoose";
import { UserModel } from "../../models/user.model";
import { ChatModel } from "../../models/chat.model";

/**
 * Create or return a support chat between a user and admin.
 * Body: { userId }
 */
export const createOrGetChat = async (req: Request, res: Response) => {
  try {
    const { userId } = req.body;
    if (!userId) return res.status(400).json({ success: false, error: "userId required" });

    const admin = await UserModel.findOne({ role: "admin" });
    if (!admin) return res.status(500).json({ success: false, error: "Admin not found" });

    // find chat containing both participants
    let chat = await ChatModel.findOne({
      participants: { $all: [new Types.ObjectId(userId), admin._id] },
      isSupportChat: true,
    })
      .populate("participants", "name email")
      .populate("messages.senderId", "name email")
      .populate("messages.receiverId", "name email");

    if (!chat) {
      chat = await ChatModel.create({
        participants: [new Types.ObjectId(userId), admin._id],
        messages: [],
        isSupportChat: true,
      });

      // re-fetch with population
      chat = await ChatModel.findById(chat._id)
        .populate("participants", "name email")
        .populate("messages.senderId", "name email")
        .populate("messages.receiverId", "name email");
    }

    return res.json({ success: true, chat });
  } catch (err) {
    console.error("createOrGetChat error →", err);
    return res.status(500).json({ success: false, error: "Server error" });
  }
};

/**
 * Get chat by id
 */
export const getChatById = async (req: Request, res: Response) => {
  try {
    const { chatId } = req.params;
    const chat = await ChatModel.findById(chatId)
      .populate("participants", "name email")
      .populate("messages.senderId", "name email")
      .populate("messages.receiverId", "name email");

    if (!chat) return res.status(404).json({ success: false, error: "Chat not found" });

    return res.json({ success: true, chat });
  } catch (err) {
    console.error("getChatById error →", err);
    return res.status(500).json({ success: false, error: "Server error" });
  }
};

/**
 * Post message via REST (fallback)
 * Body: { senderId, receiverId, message, type? }
 */
export const postMessage = async (req: Request, res: Response) => {
  try {
    const { chatId } = req.params;
    const { senderId, receiverId, message, type = "text" } = req.body;

    if (!chatId || !senderId || !receiverId || !message) {
      return res.status(400).json({ success: false, error: "Missing fields" });
    }

    const newMsg = {
      senderId: new Types.ObjectId(senderId),
      receiverId: new Types.ObjectId(receiverId),
      message,
      type,
      createdAt: new Date(),
    };

    const updatedChat = await ChatModel.findByIdAndUpdate(
      chatId,
      { $push: { messages: newMsg } },
      { new: true }
    )
      .populate("participants", "name email")
      .populate("messages.senderId", "name email")
      .populate("messages.receiverId", "name email");

    if (!updatedChat) return res.status(404).json({ success: false, error: "Chat not found" });

    const lastMessage = updatedChat.messages[updatedChat.messages.length - 1];
    return res.json({ success: true, message: lastMessage, chat: updatedChat });
  } catch (err) {
    console.error("postMessage error →", err);
    return res.status(500).json({ success: false, error: "Server error" });
  }
};
