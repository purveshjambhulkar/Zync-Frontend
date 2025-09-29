import React, { useState } from "react";
import { CgProfile } from "react-icons/cg";
import { GoFileMedia } from "react-icons/go";
import { FaVideo } from "react-icons/fa";
import { MdArticle } from "react-icons/md";
import CreatePostModel from "../../CreatePost/CreatePostModel";

const CreatePostBar = () => {
  const [open, setOpen] = useState(false);

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpenModel = () => {
    console.log("Openiing...");

    setOpen(true);


  };

  return (
    <div className="flex flex-col p-4 my-2 bg-[#0A1124] text-white rounded-xl space-y-4">
      <div className="flex items-center gap-4 text-3xl">
        <CgProfile className="text-gray-400" />
        <input
          type="text"
          readOnly
          onClick={handleOpenModel}
          placeholder="Start a post"
          className="w-full px-4 py-2 rounded-full bg-[#1C2333] border border-[#3b4054] outline-none text-sm placeholder:text-gray-400"
        />
      </div>
      <div className="flex justify-around  text-sm text-gray-300 px-4">
        <div
          className="flex items-center gap-2 hover:text-white cursor-pointer"
          onClick={handleOpenModel}
        >
          <GoFileMedia className="text-lg" />
          <span>Media</span>
        </div>
        <div className="flex items-center gap-2 hover:text-white cursor-pointer">
          <FaVideo className="text-lg" />
          <span>Video</span>
        </div>
        <div className="flex items-center gap-2 hover:text-white cursor-pointer">
          <MdArticle className="text-lg" />
          <span>Article</span>
        </div>
      </div>

      <div>
        <CreatePostModel
          handleClose={handleClose}
          open={open}
        ></CreatePostModel>
      </div>
    </div>
  );
};

export default CreatePostBar;
