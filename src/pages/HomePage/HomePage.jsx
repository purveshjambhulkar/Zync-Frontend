import React from "react";
import Sidebar from "../../Components/Sidebar/Sidebar";
import Feed from "../../Components/Feed/Feed";
import Reels from "../../Components/Reels/Reels";
import CreateReels from "../../Components/Reels/CreateReels";
import Profile from "../Profile/Profile";
import { Routes, Route } from "react-router-dom";
import Suggestions from "../../Components/Suggestions/Suggestions";
import Message from "../Message/Message";

const HomePage = () => {
  return (
    <div className="flex h-screen overflow-hidden">
      <div className="w-1/5 bg-gray-100">
        <Sidebar></Sidebar>
      </div>
      <div className="w-3/5 bg-gray-800 p-4 h-screen overflow-y-scroll scrollbar-hide">
        <Routes>
          <Route path={"/"} element={<Feed />}></Route>
          <Route path={"/reels"} element={<Reels />}></Route>
          <Route path={"/create-reels"} element={<CreateReels />}></Route>
          <Route path={"/profile/:id"} element={<Profile />}></Route>
          <Route path={"/messages"} element={<Message />}></Route>
        </Routes>
      </div>
      <div className="w-1/5 bg-gray-800 p-4">
        <Suggestions></Suggestions>
      </div>
    </div>
  );
};

export default HomePage;
