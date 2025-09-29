import React from "react";
import { CgProfile } from "react-icons/cg";
import SuggestionCard from "./SuggestionCard";

const suggestionsData = [
  { icon: <CgProfile />, name: "sarcastic sher" },
  { icon: <CgProfile />, name: "coding panda" },
  { icon: <CgProfile />, name: "happy hippo" },
  { icon: <CgProfile />, name: "curious cat" },
  { icon: <CgProfile />, name: "brave bear" },
  { icon: <CgProfile />, name: "wise owl" },
];

const Suggestions = () => {
  return (
    <div className="flex flex-col bg-[#0A1124] text-white p-4 rounded-lg gap-4">
      <input
        type="text"
        placeholder="Search for user"
        className="w-full px-4 py-2 rounded-full bg-[#1C2333] border border-[#3b4054] outline-none text-sm placeholder:text-gray-400"
      />
      <div className="text-sm font-semibold text-gray-300 px-2">
        Suggestions for you
      </div>
      <div className="flex flex-col gap-2 text-2xl">
        {suggestionsData.map((sugg, idx) => (
          <SuggestionCard key={idx} name={sugg.name} icon={sugg.icon} />
        ))}
      </div>
    </div>
  );
};

export default Suggestions;
