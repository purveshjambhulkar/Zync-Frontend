import React, { useState, useEffect } from "react";
import { CgProfile } from "react-icons/cg";
import UserPosts from "../../Components/Profile/UserPosts";
import UserReelsCard from "../../Components/Reels/UserReelsCard";
import axiosPrivate from "../../api/axiosPrivate";
import { useSelector } from "react-redux";

const Saved = () => <div className="mt-4">These are your Saved items</div>;
const Repost = () => <div className="mt-4">These are your Reposts</div>;

const Profile = () => {
  const [activeTab, setActiveTab] = useState("POST");

  const profile = useSelector((state) => state.auth.user);

  const renderContent = () => {
    switch (activeTab) {
      case "POST":
        return <UserPosts />;
      case "REELS":
        return <UserReelsCard />;
      case "SAVED":
        return <Saved />;
      case "REPOST":
        return <Repost />;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-xl mx-auto font-sans text-white">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="text-6xl bg-gray-700 p-4 rounded-full">
          <CgProfile />
        </div>
        <div>
          <h1 className="text-xl font-semibold">
            {profile ? profile.firstName : "Loading..."}
          </h1>
          <p className="text-sm opacity-70">
            {profile ? `@${profile.firstName}` : ""}
          </p>
        </div>
      </div>

      {/* Edit button */}
      <div className="mt-4">
        <button className="px-4 py-1 bg-gray-700 text-sm rounded-md font-medium">
          Edit Profile
        </button>
      </div>

      {/* Stats */}
      <div className="mt-4 flex justify-between text-center">
        <div>
          <p className="font-bold text-lg">{profile?.posts?.length || 0}</p>
          <p className="text-sm opacity-70">Posts</p>
        </div>
        <div>
          <p className="font-bold text-lg">{profile?.followers?.length || 0}</p>
          <p className="text-sm opacity-70">Followers</p>
        </div>
        <div>
          <p className="font-bold text-lg">{profile?.following?.length || 0}</p>
          <p className="text-sm opacity-70">Following</p>
        </div>
      </div>

      {/* Tabs */}
      <div className="mt-6 grid grid-cols-4 border-t border-b border-white text-center">
        {["POST", "REELS", "SAVED", "REPOST"].map((tab) => (
          <div
            key={tab}
            className={`py-2 font-semibold cursor-pointer ${
              activeTab === tab
                ? "bg-white text-black"
                : "hover:bg-white hover:text-black"
            }`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </div>
        ))}
      </div>

      {/* Dynamic tab content */}
      {renderContent()}
    </div>
  );
};

export default Profile;
