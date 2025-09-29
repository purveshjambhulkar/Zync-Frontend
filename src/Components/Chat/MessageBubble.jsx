// MessageBubble.jsx
import React from "react";

const MessageBubble = ({ message, isMine }) => {
  const formatTime = (timestamp) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  return (
    <div className={`flex ${isMine ? "justify-end" : "justify-start"} mb-2`}>
      <div className="max-w-xs lg:max-w-md">
        <div
          className={`px-4 py-2 rounded-2xl ${
            isMine
              ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-br-sm"
              : "bg-[#1C2333] text-gray-200 rounded-bl-sm"
          } shadow-md`}
        >
          <div className="break-words">{message.content}</div>
        </div>
        <div
          className={`text-xs text-gray-500 mt-1 ${
            isMine ? "text-right" : "text-left"
          }`}
        >
          {formatTime(message.timeStamp)}
        </div>
      </div>
    </div>
  );
};

export default MessageBubble;
