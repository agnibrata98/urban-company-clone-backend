"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.default = chatSocket;
function chatSocket(io) {
    io.on("connection", (socket) => {
        console.log("Socket connected:", socket.id);
        // Join room for a support chat (user-admin)
        socket.on("joinSupportChat", (chatId) => {
            socket.join(chatId);
            console.log(`Socket ${socket.id} joined support chat room: ${chatId}`);
        });
        // Handle messages
        socket.on("sendSupportMessage", (data) => {
            console.log("Support message:", data);
            io.to(data.chatId).emit("receiveSupportMessage", data);
            // Save to DB
            // ChatsModel.findByIdAndUpdate(data.chatId, { $push: { messages: { senderId: data.senderId, message: data.message } } })
        });
        socket.on("disconnect", () => {
            console.log("Socket disconnected:", socket.id);
        });
    });
}
