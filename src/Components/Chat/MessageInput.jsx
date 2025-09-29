// MessageInput.jsx
import React, { useState } from "react";

const MessageInput = ({ onSendMessage }) => {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  const handleSend = async () => {
    if (message.trim() === "" || sending) return;

    setSending(true);
    try {
      await onSendMessage(message.trim());
      setMessage("");
    } catch (error) {
      console.error("Error sending message:", error);
    } finally {
      setSending(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="p-4 border-t border-gray-700 bg-[#1C2333]">
      <div className="flex items-end space-x-3">
        <div className="flex-1">
          <textarea
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            rows="1"
            className="w-full px-4 py-2 rounded-2xl bg-[#0B1120] text-white outline-none border border-gray-600 focus:border-blue-500 resize-none max-h-32"
            style={{ minHeight: "40px" }}
          />
        </div>
        <button
          onClick={handleSend}
          disabled={message.trim() === "" || sending}
          className={`px-6 py-2 rounded-2xl font-medium transition-all ${
            message.trim() === "" || sending
              ? "bg-gray-600 text-gray-400 cursor-not-allowed"
              : "bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 transform hover:scale-105"
          }`}
        >
          {sending ? "..." : "Send"}
        </button>
      </div>
    </div>
  );
};

export default MessageInput;
