import React from "react";
import { auth } from "../assets/firebase";
import Navbar from "../components/Navbar";
import "../styles/profile.css";

function Profile() {
  const user = auth.currentUser;
  
  return (
    <div>
      <Navbar />
      <div className="profile-container">
        <h2>Your profile</h2>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>User ID:</strong> {user.uid}</p>
      </div>
    </div>
  );
}

export default Profile; 