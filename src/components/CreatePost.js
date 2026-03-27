import React, { useState } from "react";
import { db, auth } from "../assets/firebase";
import { addDoc, collection } from "firebase/firestore";

function CreatePost({ refresh }) {
  const [text, setText] = useState("");

  const createPost = async () => {
    if (!text.trim()) return;

    try{
      await addDoc(collection(db, "posts"), {
        text,
        user: auth.currentUser.email,
        userId: auth.currentUser.uid,
        likes: 0,
        likedBy: [],
        createdAt: new Date()
      });
      
      setText("");
      refresh();
    } catch (err) {
      console.error("Couldn't create post.", err);
    }
  };

  return (
    <div className="create-post">
      <input 
      value={text}
      placeholder="What's on your mind?"
      onChange={(e) => setText(e.target.value)}
      />
      <button className="btn-shiny" onClick={createPost}>Post</button>
    </div>
  );
}

export default CreatePost;
