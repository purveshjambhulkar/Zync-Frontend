import React from "react";
import { useNavigate } from "react-router-dom";

const SidebarItems = ({ name, icon, link }) => {
  const navigate = useNavigate();
  return (
    <div
      className="flex items-center space-x-3 text-lg px-4 py-2 rounded-md hover:bg-[#1C2333] cursor-pointer transition-all"
      onClick={() => navigate(link)}
    >
      <div className="text-2xl">{icon}</div>
      <span>{name}</span>
    </div>
  );
};

export default SidebarItems;
