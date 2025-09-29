// ChatListItem.jsx
import React from "react";

const ChatListItem = ({ chat, onClick, currentUserId }) => {
  // Get the other user in the chat (not the current user)
  const otherUser = chat.users.find((user) => user.id !== currentUserId);
  const displayName = otherUser
    ? `${otherUser.firstName || ""} ${otherUser.lastName || ""}`.trim() ||
      otherUser.email
    : "Unknown User";

  // Get the last message
  const lastMessage =
    chat.messages && chat.messages.length > 0
      ? chat.messages[chat.messages.length - 1]
      : null;

  const lastMessageText = lastMessage?.content || "No messages yet";
  const initials =
    displayName
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase() || "U";

  return (
    <div
      className="flex items-center p-3 hover:bg-[#1C2333] cursor-pointer border-b border-gray-700/50"
      onClick={onClick}
    >
      <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center text-white font-semibold">
        {initials}
      </div>
      <div className="ml-3 flex-1">
        <div className="font-semibold text-white">{displayName}</div>
        <div className="text-gray-400 text-sm truncate">{lastMessageText}</div>
        {lastMessage && (
          <div className="text-xs text-gray-500 mt-1">
            {new Date(lastMessage.timeStamp).toLocaleDateString()}
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatListItem;
