import React, { useState } from "react";
import ChatListItem from "./ChatListItem";

const ChatSidebar = ({ chats, users, onSelectChat, onCreateChat }) => {
  const [search, setSearch] = useState("");
  const [showUsers, setShowUsers] = useState(false);

  // Get current user ID from JWT token or context
  // For now, assuming user ID 54 based on the API responses
  const currentUserId = 54; // You should get this from your auth context

  const filteredChats = chats.filter((chat) => {
    const otherUser = chat.users.find((user) => user.id !== currentUserId);
    const displayName = otherUser
      ? `${otherUser.firstName || ""} ${otherUser.lastName || ""}`.trim() ||
        otherUser.email
      : "";
    return displayName.toLowerCase().includes(search.toLowerCase());
  });

  const availableUsers = users
    .filter(
      (user) =>
        user.id !== currentUserId &&
        !chats.some((chat) =>
          chat.users.some((chatUser) => chatUser.id === user.id)
        )
    )
    .filter((user) => {
      const displayName =
        `${user.firstName || ""} ${user.lastName || ""}`.trim() || user.email;
      return displayName.toLowerCase().includes(search.toLowerCase());
    });

  const handleUserClick = async (user) => {
    const newChat = await onCreateChat(user.id);
    if (newChat) {
      onSelectChat(newChat);
      setShowUsers(false);
      setSearch("");
    }
  };

  return (
    <div className="h-full flex flex-col bg-[#0B1120]">
      {/* Header */}
      <div className="p-4 border-b border-gray-700">
        <h2 className="text-xl font-bold text-white mb-3">Messages</h2>

        {/* Search */}
        <input
          type="text"
          placeholder="Search conversations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-3 py-2 rounded-md bg-[#1C2333] text-white outline-none border border-gray-600 focus:border-blue-500"
        />

        {/* Toggle between chats and users */}
        <div className="flex mt-3 space-x-2">
          <button
            onClick={() => setShowUsers(false)}
            className={`px-3 py-1 rounded text-sm ${
              !showUsers
                ? "bg-blue-600 text-white"
                : "bg-[#1C2333] text-gray-400"
            }`}
          >
            Chats
          </button>
          <button
            onClick={() => setShowUsers(true)}
            className={`px-3 py-1 rounded text-sm ${
              showUsers
                ? "bg-blue-600 text-white"
                : "bg-[#1C2333] text-gray-400"
            }`}
          >
            New Chat
          </button>
        </div>
      </div>

      {/* Chat/User List */}
      <div className="flex-1 overflow-y-auto">
        {!showUsers ? (
          // Show existing chats
          filteredChats.length > 0 ? (
            filteredChats.map((chat) => (
              <ChatListItem
                key={chat.id}
                chat={chat}
                currentUserId={currentUserId}
                onClick={() => onSelectChat(chat)}
              />
            ))
          ) : (
            <div className="p-4 text-gray-400 text-center">No chats found</div>
          )
        ) : // Show available users for new chats
        availableUsers.length > 0 ? (
          availableUsers.map((user) => {
            const displayName =
              `${user.firstName || ""} ${user.lastName || ""}`.trim() ||
              user.email;
            const initials =
              displayName
                .split(" ")
                .map((n) => n[0])
                .join("")
                .toUpperCase() || "U";

            return (
              <div
                key={user.id}
                className="flex items-center p-3 hover:bg-[#1C2333] cursor-pointer border-b border-gray-700/50"
                onClick={() => handleUserClick(user)}
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-r from-green-500 to-blue-600 flex items-center justify-center text-white font-semibold">
                  {initials}
                </div>
                <div className="ml-3">
                  <div className="font-semibold text-white">{displayName}</div>
                  <div className="text-gray-400 text-sm">{user.email}</div>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-4 text-gray-400 text-center">
            No new users to chat with
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatSidebar;
