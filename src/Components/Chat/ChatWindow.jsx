// ChatWindow.jsx
import React, { useState, useEffect, useRef } from "react";
import MessageBubble from "./MessageBubble";
import MessageInput from "./MessageInput";
import axiosPrivate from "../../api/axiosPrivate";

const ChatWindow = ({ chat, onMessageSent }) => {
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);
  const currentUserId = 54; // Get from auth context

  useEffect(() => {
    if (chat) {
      fetchMessages();
    }
  }, [chat]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const fetchMessages = async () => {
    try {
      setLoading(true);
      const response = await axiosPrivate.get(`/messages/chat/${chat.id}`);
      // Filter out messages with null content
      const validMessages = response.data.filter((msg) => msg.content !== null);
      setMessages(validMessages);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching messages:", error);
      setLoading(false);
    }
  };

  const handleSendMessage = async (messageContent) => {
    try {
      const response = await axiosPrivate.post(`/messages/chat/${chat.id}`, {
        content: messageContent,
      });

      // Add the new message to the list
      setMessages((prev) => [...prev, response.data]);
      onMessageSent(); // Notify parent component
    } catch (error) {
      console.error("Error sending message:", error);
    }
  };

  if (!chat) return null;

  // Get the other user in the chat
  const otherUser = chat.users.find((user) => user.id !== currentUserId);
  const displayName = otherUser
    ? `${otherUser.firstName || ""} ${otherUser.lastName || ""}`.trim() ||
      otherUser.email
    : "Unknown User";

  return (
    <div className="h-full flex flex-col bg-[#0B1120]">
      {/* Header */}
      <div className="p-4 border-b border-gray-700 bg-[#1C2333]">
        <div className="flex items-center">
          <div className="w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold mr-3">
            {displayName
              .split(" ")
              .map((n) => n[0])
              .join("")
              .toUpperCase() || "U"}
          </div>
          <div>
            <div className="font-semibold text-white">{displayName}</div>
            <div className="text-sm text-gray-400">{otherUser?.email}</div>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 space-y-3 overflow-y-auto bg-[#0B1120]">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-gray-400">Loading messages...</div>
          </div>
        ) : messages.length > 0 ? (
          messages.map((msg) => (
            <MessageBubble
              key={msg.id}
              message={msg}
              isMine={msg.user?.id === currentUserId}
            />
          ))
        ) : (
          <div className="flex items-center justify-center h-full">
            <div className="text-gray-400">
              No messages yet. Start the conversation!
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  );
};

export default ChatWindow;
