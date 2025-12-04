"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.postMessage = exports.getChatById = exports.createOrGetChat = void 0;
const mongoose_1 = require("mongoose");
const user_model_1 = require("../../models/user.model");
const chat_model_1 = require("../../models/chat.model");
/**
 * Create or return a support chat between a user and admin.
 * Body: { userId }
 */
const createOrGetChat = async (req, res) => {
    try {
        const { userId } = req.body;
        if (!userId)
            return res.status(400).json({ success: false, error: "userId required" });
        const admin = await user_model_1.UserModel.findOne({ role: "admin" });
        if (!admin)
            return res.status(500).json({ success: false, error: "Admin not found" });
        // find chat containing both participants
        let chat = await chat_model_1.ChatModel.findOne({
            participants: { $all: [new mongoose_1.Types.ObjectId(userId), admin._id] },
            isSupportChat: true,
        })
            .populate("participants", "name email")
            .populate("messages.senderId", "name email")
            .populate("messages.receiverId", "name email");
        if (!chat) {
            chat = await chat_model_1.ChatModel.create({
                participants: [new mongoose_1.Types.ObjectId(userId), admin._id],
                messages: [],
                isSupportChat: true,
            });
            // re-fetch with population
            chat = await chat_model_1.ChatModel.findById(chat._id)
                .populate("participants", "name email")
                .populate("messages.senderId", "name email")
                .populate("messages.receiverId", "name email");
        }
        return res.json({ success: true, chat });
    }
    catch (err) {
        console.error("createOrGetChat error →", err);
        return res.status(500).json({ success: false, error: "Server error" });
    }
};
exports.createOrGetChat = createOrGetChat;
/**
 * Get chat by id
 */
const getChatById = async (req, res) => {
    try {
        const { chatId } = req.params;
        const chat = await chat_model_1.ChatModel.findById(chatId)
            .populate("participants", "name email")
            .populate("messages.senderId", "name email")
            .populate("messages.receiverId", "name email");
        if (!chat)
            return res.status(404).json({ success: false, error: "Chat not found" });
        return res.json({ success: true, chat });
    }
    catch (err) {
        console.error("getChatById error →", err);
        return res.status(500).json({ success: false, error: "Server error" });
    }
};
exports.getChatById = getChatById;
/**
 * Post message via REST (fallback)
 * Body: { senderId, receiverId, message, type? }
 */
const postMessage = async (req, res) => {
    try {
        const { chatId } = req.params;
        const { senderId, receiverId, message, type = "text" } = req.body;
        if (!chatId || !senderId || !receiverId || !message) {
            return res.status(400).json({ success: false, error: "Missing fields" });
        }
        const newMsg = {
            senderId: new mongoose_1.Types.ObjectId(senderId),
            receiverId: new mongoose_1.Types.ObjectId(receiverId),
            message,
            type,
            createdAt: new Date(),
        };
        const updatedChat = await chat_model_1.ChatModel.findByIdAndUpdate(chatId, { $push: { messages: newMsg } }, { new: true })
            .populate("participants", "name email")
            .populate("messages.senderId", "name email")
            .populate("messages.receiverId", "name email");
        if (!updatedChat)
            return res.status(404).json({ success: false, error: "Chat not found" });
        const lastMessage = updatedChat.messages[updatedChat.messages.length - 1];
        return res.json({ success: true, message: lastMessage, chat: updatedChat });
    }
    catch (err) {
        console.error("postMessage error →", err);
        return res.status(500).json({ success: false, error: "Server error" });
    }
};
exports.postMessage = postMessage;
