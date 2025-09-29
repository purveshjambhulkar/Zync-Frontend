import React from "react";
import { CgProfile } from "react-icons/cg";

const StoriesAvatar = ({ name, image }) => {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-14 h-14 rounded-full bg-gray-700 flex items-center justify-center overflow-hidden text-white">
        {image ? (
          <img
            src={image}
            alt="avatar"
            className="w-full h-full object-cover"
          />
        ) : (
          <CgProfile className="text-3xl" />
        )}
      </div>
      <span className="text-sm mt-1">{name}</span>
    </div>
  );
};

export default StoriesAvatar;
