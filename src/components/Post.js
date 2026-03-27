import React from "react";
import { db, auth } from "../assets/firebase";
import { doc, updateDoc, deleteDoc, CollectionReference } from "firebase/firestore";
import Comment from "./Comment";
import "../styles/components.css";

function Post({ post, refresh }) {
  const currentUserId = auth.currentUser?.uid;
  const postRef = doc(db, "posts", post.id)

  const handleLike = async () => {
    if (!currentUserId) return;
    const likedBy = post.likedBy || [];
    const hasLiked = likedBy.includes(currentUserId);
    const newLikedBy = hasLiked
      ? likedBy.filter(id => id !== currentUserId)
      : [...likedBy, currentUserId];

    await updateDoc(postRef, {
      likes: hasLiked
        ? (post.likes || 1) - 1
        : (post.likes || 0) + 1,
      likedBy: newLikedBy,
    });

    refresh();
  };

  const handleDelete = async () => {
    if (post.userId !== currentUserId) return;
    if (window.confirm("Vil du slette dette opslag")) {
      await deleteDoc(postRef);
      refresh();
    }
  };

  const hasLiked = post.likedBy?.includes(auth.currentUser?.uid);

  return (
    <div className="post">
      <p>{post.text}</p>
      <p>{post.user}</p>
      <p>Likes: {post.likes || 0}</p>

      <button className="btn-shiny" onClick={handleLike}>
        {hasLiked ? "Unlike" : "Like"}
      </button>

      {post.userId === currentUserId && (
        <button className="deleteButton" onClick={handleDelete}>
          Delete
        </button>
      )}

      <Comment postId={post.id} />
    </div>
  );
};

export default Post;