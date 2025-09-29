import React, { useEffect, useState } from "react";
import PostCard from "../Feed/Posts/PostCard";
import axiosPrivate from "../../api/axiosPrivate";
import { useSelector } from "react-redux";

const UserPosts = () => {
  const [posts, setPosts] = useState([]);
  const user = useSelector((state) => state.auth.user);

  const getPosts = async () => {
    try {
      const { data } = await axiosPrivate.get(`/posts/users/${user.id}`);
      setPosts(data);
      console.log("Post data");
      console.log(data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <div>
      {posts.length === 0 ? (
        <p className="text-gray-400 text-center mt-4">No posts yet.</p>
      ) : (
        posts.map((post) => (
          <PostCard
            id={post.id}
            key={post.id}
            firstname={post.user.firstName}
            lastname={post.user.lastName}
            caption={post.caption}
            post={post.image || post.video}
            username={post.user.email.split("@")[0]}
            comments={post.comments}
          />
        ))
      )}
    </div>
  );
};

export default UserPosts;
