import React, { useState } from "react";
import { CgProfile } from "react-icons/cg";
import { CiMenuBurger } from "react-icons/ci";
import { FcLike } from "react-icons/fc";
import { FaComments } from "react-icons/fa";
import { CiBookmark } from "react-icons/ci";
import { FaBookmark } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa6";
import axiosPrivate from "../../../api/axiosPrivate";

const PostCard = ({
  id,
  firstname,
  lastname,
  username,
  caption,
  post,
  comments,
}) => {
  const [showComments, setShowComments] = useState(false);
  const [newComment, setNewComment] = useState("");
  const [commentList, setCommentList] = useState(comments || []);

  const handleAddComment = async () => {
    if (newComment.trim() === "") return;

    try {
      const { data } = await axiosPrivate.post(`/comments/post/${id}`, {
        content: newComment,
      });

      setCommentList((prev) => [...prev, data]);
      setNewComment("");
    } catch (error) {
      console.error("Error adding comment:", error);
    }
  };

  return (
    <div className="bg-[#0B1120] text-white rounded-xl shadow-md p-4 m-4 space-y-4 w-full mx-auto">
      <div className="flex justify-between items-center">
        <div className="flex items-center text-xl space-x-2">
          <CgProfile className="text-3xl" />
          <span className="font-semibold">@{username}</span>
        </div>
        <CiMenuBurger className="text-2xl cursor-pointer" />
      </div>

      {post && (
        <img
          src={post}
          alt="post"
          className="rounded-md w-full h-auto max-h-[400px] object-cover"
        />
      )}

      <div className="text-sm text-gray-300">{caption}</div>

      <div className="flex justify-between items-center text-2xl cursor-pointer">
        <div className="flex items-center space-x-4">
          {true ? <FcLike /> : <FaRegHeart />}
          <FaComments onClick={() => setShowComments(!showComments)} />
        </div>
        {true ? <FaBookmark /> : <CiBookmark />}
      </div>

      {showComments && (
        <div className="mt-4 space-y-3">
          <div className="space-y-2">
            {commentList.length > 0 ? (
              commentList.map((comment) => (
                <div
                  key={comment.id}
                  className="flex items-start space-x-2 bg-[#1C2333] p-2 rounded-lg"
                >
                  <CgProfile className="text-2xl" />
                  <div>
                    <span className="font-semibold text-sm">
                      @{comment.user?.firstName || "user"}
                    </span>
                    <p className="text-gray-300 text-sm">{comment.content}</p>
                  </div>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-sm">No comments yet.</p>
            )}
          </div>

          <div className="flex items-center space-x-2 mt-2">
            <input
              type="text"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Add a comment..."
              className="flex-1 px-3 py-2 rounded-lg bg-[#1C2333] text-white outline-none"
            />
            <button
              onClick={handleAddComment}
              className="px-3 py-2 bg-blue-600 rounded-lg text-sm hover:bg-blue-700"
            >
              Post
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PostCard;
