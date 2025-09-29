import React from "react";
import PostCard from "./Posts/PostCard";
import StoriesBar from "./StoriesBar/StoriesBar";
import CreatePostBar from "./Posts/CreatePostBar";
import Posts from "./Posts/Posts";

const Feed = () => {
  return (
    <div className="">
      <StoriesBar></StoriesBar>
      <CreatePostBar></CreatePostBar>
      <Posts></Posts>
    </div>
  );
};

export default Feed;
