import React, { useState, useEffect } from "react";
import { db, auth } from "../assets/firebase";
import { addDoc, collection, getDocs } from "firebase/firestore";


function Comment({ postId }) {
  const [comment, setComment] = useState("");
  const [comments, setComments] = useState([]);
  const commentsRef = collection(db, "posts", postId, "comments");

  const fetchComments = async () => {
    const data = await getDocs(commentsRef);
    setComments(data.docs.map(doc => ({ id: doc.id, ...doc.data() })));
  };

  const addComment = async () => {
    if (!comment.trim()) return;

    await addDoc(commentsRef, {
      text: comment,
      user: auth.currentUser.email,
      createdAt: new Date()
    });

    setComment("");
    fetchComments();
  };

  useEffect(() => {
    fetchComments();
  }, [postId]);

  return (
    <div className="comment-section">
      <input
        value={comment}
        placeholder="Write a comment..."
        onChange={(e) => setComment(e.target.value)}
      />
      <button className="btn-shiny" onClick={addComment}>Send</button>

      {comments.map((c) => (
        <p key={c.id}><strong>{c.user}</strong> {c.text}</p>
      ))}
    </div>
  );
}

export default Comment;