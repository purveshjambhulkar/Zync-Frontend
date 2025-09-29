import React, { use } from "react";
import { IoHomeSharp } from "react-icons/io5";
import { BsCameraReelsFill } from "react-icons/bs";
import { IoIosCreate } from "react-icons/io";
import { IoMdNotifications } from "react-icons/io";
import { FiMessageSquare } from "react-icons/fi";
import { FaListAlt } from "react-icons/fa";
import { FaPeopleGroup } from "react-icons/fa6";
import { CgProfile } from "react-icons/cg";
import logo from "../../assets/logo.png";
import SidebarItems from "./SidebarItems";
import SidebarProfileCard from "./SidebarProfileCard";
import { useSelector } from "react-redux";

const sideBarItemsList = [
  { name: "Home", icon: <IoHomeSharp />, link: "/" },
  { name: "Reels", icon: <BsCameraReelsFill />, link: "/reels" },
  { name: "Create Reels", icon: <IoIosCreate />, link: "/create-reels" },
  {
    name: "Notifications",
    icon: <IoMdNotifications />,
    link: "/notifications",
  },
  { name: "Messages", icon: <FiMessageSquare />, link: "/messages" },
  { name: "Lists", icon: <FaListAlt />, link: "/lists" },
  { name: "Communities", icon: <FaPeopleGroup />, link: "/communities" },
  { name: "Profile", icon: <CgProfile />, link: "/profile/1" },
];

const Sidebar = () => {

  const user = useSelector((state) => state.auth.user)
  console.log("this is state" )
  console.log(user);

  return (
    <div className="h-screen bg-[#0B1120] text-white flex flex-col justify-between px-4 border-r border-gray-700  overflow-y-hidden">
      <div>
        <img src={logo} alt="zync logo" className="w-36 h-auto mb-6 mx-auto invert" />
        <div className="space-y-2">
          {sideBarItemsList.map((item, i) => (
            <SidebarItems
              key={i}
              name={item.name}
              icon={item.icon}
              link={item.link}
            />
          ))}
        </div>
      </div>
      <SidebarProfileCard firstname={user.firstName}  icon={<CgProfile />} />
    </div>
  );
};

export default Sidebar;
