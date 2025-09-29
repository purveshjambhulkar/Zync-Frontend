import React from "react";

const SuggestionCard = ({ name, icon }) => {
  return (
    <div className="flex items-center justify-between px-4 py-2 hover:bg-gray-600 rounded-md cursor-pointer">
      <div className="flex items-center gap-3">
        <div className="text-2xl">{icon}</div>
        <span className="text-sm font-medium">{name}</span>
      </div>
      <button className="text-sm text-blue-400 font-semibold hover:underline">
        Follow
      </button>
    </div>
  );
};

export default SuggestionCard;
