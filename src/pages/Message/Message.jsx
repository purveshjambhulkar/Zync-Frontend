// ChatContainer.jsx (Message component)
import React, { useState, useEffect } from "react";
import ChatSidebar from "../../Components/Chat/ChatSidebar";
import ChatWindow from "../../Components/Chat/ChatWindow";
import axiosPrivate from "../../api/axiosPrivate";

const Message = () => {
  const [selectedChat, setSelectedChat] = useState(null);
  const [chats, setChats] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchInitialData();
  }, []);

  const fetchInitialData = async () => {
    try {
      // Fetch user chats
      const userChatsResponse = await axiosPrivate.get("/chats");
      setChats(userChatsResponse.data);

      // Fetch all users for creating new chats
      const usersResponse = await axiosPrivate.get("/users");
      setUsers(usersResponse.data);

      setLoading(false);
    } catch (error) {
      console.error("Error fetching initial data:", error);
      setLoading(false);
    }
  };

  const createNewChat = async (userId2) => {
    try {
      const response = await axiosPrivate.post("/chats", { userId2 });
      const newChat = response.data;
      setChats((prevChats) => [...prevChats, newChat]);
      return newChat;
    } catch (error) {
      console.error("Error creating chat:", error);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-[#0B1120] text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-[#0B1120] text-white">
      {/* Sidebar */}
      <div className="w-1/3 border-r border-gray-700">
        <ChatSidebar
          chats={chats}
          users={users}
          onSelectChat={setSelectedChat}
          onCreateChat={createNewChat}
        />
      </div>

      {/* Chat Window */}
      <div className="flex-1">
        {selectedChat ? (
          <ChatWindow
            chat={selectedChat}
            onMessageSent={() => fetchInitialData()} // Refresh chats when message sent
          />
        ) : (
          <div className="flex items-center justify-center h-full text-gray-400">
            Select a chat to start messaging
          </div>
        )}
      </div>
    </div>
  );
};

export default Message;
