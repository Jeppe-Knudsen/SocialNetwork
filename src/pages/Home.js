import React, { useState, useEffect } from "react";
import { db } from "../assets/firebase";
import { collection, getDocs } from "firebase/firestore";
import Navbar from "../components/Navbar";
import Post from "../components/Post";
import CreatePost from "../components/CreatePost";

function Home() {
  const [posts, setPosts] = useState([]);

  const postsRef = collection(db, "posts");

  const fetchPosts = async () => {
    try {
      const data = await getDocs(postsRef);
      setPosts(data.docs.map(doc => ({ ...doc.data(), id: doc.id })));
    } catch (err) {
      console.error("Failed to fetch posts:", err);
    }
  };

  useEffect(() => { fetchPosts() }, []);

  return (
    <div>
      <Navbar />
      <div className="home-container">
        <CreatePost refresh={fetchPosts} />

        <div className="posts">
          {posts.map((post) => (
            <Post key={post.id} post={post} refresh={fetchPosts} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;