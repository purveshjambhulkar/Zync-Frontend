import React, { useState } from "react";
import { AiFillHeart } from "react-icons/ai";

const UserReelsCard = () => {
  const [liked, setLiked] = useState(false);
  const [likes, setLikes] = useState(127);

  const toggleLike = () => {
    if (liked) {
      setLikes(likes - 1);
    } else {
      setLikes(likes + 1);
    }
    setLiked(!liked);
  };

  return (
    <div className="w-full h-[500px] bg-black rounded-xl overflow-hidden relative flex flex-col justify-end p-4 text-white">
      <video
        src="https://www.w3schools.com/html/mov_bbb.mp4"
        autoPlay
        loop
        muted
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      />
      <div className="relative z-10">
        <h2 className="text-lg font-semibold">@dashrath_j</h2>
        <p className="text-sm opacity-80">Enjoying the vibes 🕺🔥</p>
        <div className="mt-2 flex items-center gap-2">
          <button
            onClick={toggleLike}
            className={`text-2xl ${liked ? "text-red-500" : "text-white"}`}
          >
            <AiFillHeart />
          </button>
          <span className="text-sm">{likes} likes</span>
        </div>
      </div>
    </div>
  );
};

export default UserReelsCard;
