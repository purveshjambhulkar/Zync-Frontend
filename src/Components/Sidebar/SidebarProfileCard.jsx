import React, { useState } from "react";
import { CiMenuBurger } from "react-icons/ci";
import Popover from "@mui/material/Popover";
import Button from "@mui/material/Button";
import { logout } from "../../features/Authentication/authSlice";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

const SidebarProfileCard = ({ firstname, icon }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState(null);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    handleClose(); // Close popover first
    dispatch(logout()); // Clear Redux auth state
    localStorage.clear(); // Optional: clear all localStorage
    
    window.location.href = "/login"; // fo
  };

  const open = Boolean(anchorEl);
  const id = open ? "profile-popover" : undefined;

  return (
    <>
      {/* Profile card */}
      <div className="flex items-center justify-between p-3 rounded-lg hover:bg-[#1C2333] cursor-pointer transition-all">
        <div className="flex items-center space-x-3 text-lg">
          <div className="text-2xl">{icon}</div>
          <span>{firstname}</span>
        </div>
        <div className="text-xl" onClick={handleClick}>
          <CiMenuBurger />
        </div>
      </div>

      {/* Popover with logout */}
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{ vertical: "bottom", horizontal: "left" }}
        PaperProps={{
          style: {
            backgroundColor: "#1C2333",
            color: "white",
            borderRadius: "12px",
            padding: "8px",
          },
        }}
      >
        <Button
          fullWidth
          onClick={handleLogout}
          style={{
            color: "white",
            justifyContent: "flex-start",
            textTransform: "none",
          }}
        >
          Logout
        </Button>
      </Popover>
    </>
  );
};

export default SidebarProfileCard;
