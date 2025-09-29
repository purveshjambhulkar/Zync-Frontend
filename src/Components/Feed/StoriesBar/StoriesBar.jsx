import React from "react";
import { CiCirclePlus } from "react-icons/ci";
import StoriesAvatar from "./StoriesAvatar";

const storesData = [
  { name: "diana", image: "" },
  { name: "rica", image: "" },
  { name: "mango", image: "" },
  { name: "harry", image: "" },
  { name: "goldy", image: "" },
  { name: "manu", image: "" },
  { name: "alex", image: "" },
  { name: "sophia", image: "" },
  { name: "john", image: "" },
  { name: "emma", image: "" },
  { name: "liam", image: "" },
  { name: "olivia", image: "" },
  { name: "noah", image: "" },
  { name: "ava", image: "" },
  { name: "lucas", image: "" },
];

const StoriesBar = () => {
  return (
    <div className="flex flex-row items-center space-x-4 p-4 mb-3 bg-[#0A1124] text-white overflow-x-auto scrollbar-hide rounded-2xl ">
      <div className="flex flex-col items-center">
        <CiCirclePlus className="text-5xl p-1 rounded-full border-2 border-gray-500" />
        <span className="text-sm mt-1">New</span>
      </div>
      {storesData.map((story, index) => (
        <StoriesAvatar key={index} name={story.name} image={story.image} />
      ))}
    </div>
  );
};

export default StoriesBar;
