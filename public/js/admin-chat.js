// public/js/admin-chat.js
document.addEventListener("DOMContentLoaded", () => {
  const socket = io(); // uses server served /socket.io/socket.io.js

  const adminId = document.getElementById("adminId").value;
  const chatId = document.getElementById("chatId").value;
  const userId = document.getElementById("userId").value;

  const inputEl = document.getElementById("chatInput");
  const sendBtn = document.getElementById("sendBtn");
  const chatBox = document.getElementById("chatBox");

  // Join room
  socket.emit("join-room", { chatId, userId: adminId });

  // listen new messages
  socket.on("new-message", ({ chatId: incoming, message }) => {
    if (incoming !== chatId) return;
    appendMessage(message);
  });

  sendBtn.addEventListener("click", sendMessage);
  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter") sendMessage();
  });

  async function sendMessage() {
    const text = inputEl.value.trim();
    if (!text) return;

    const payload = {
      chatId,
      senderId: adminId,
      receiverId: userId,
      message: text,
      type: "text",
    };

    // optimistic UI
    appendLocalMessage(payload);
    inputEl.value = "";

    // emit
    socket.emit("send-message", payload);

    // POST fallback
    try {
      await fetch(`/api/chats/${chatId}/message`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error("persist fallback failed", err);
    }
  }

  function appendLocalMessage(payload) {
    const div = document.createElement("div");
    div.className = "msg admin-msg";
    div.textContent = payload.message;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
  }

  function appendMessage(msg) {
    // msg may be a populated message object or raw
    const text = msg.message || msg;
    const sender = (msg.senderId && (msg.senderId._id || msg.senderId)) || null;
    const isAdmin = String(sender) === String(adminId);

    const div = document.createElement("div");
    div.className = isAdmin ? "msg admin-msg" : "msg user-msg";
    div.textContent = text;
    chatBox.appendChild(div);
    chatBox.scrollTop = chatBox.scrollHeight;
  }
});
