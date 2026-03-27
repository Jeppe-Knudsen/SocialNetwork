import React from "react";
import { useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../assets/firebase";
import "../styles/navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const logout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (err) {
      console.error("Logout fejl:", err);
    }
  };

  return (
    <div className="navbar">
      <div className="nav-left">
        <button className="btn-shiny" onClick={() => navigate("/profile")}>Profile</button>
      </div>

      <div className="nav-center">
        <h3 onClick={() => navigate("/home")} style={{ cursor: 'pointer' }}>
          The Social Network
        </h3>
        <button className="btn-shiny" onClick={() => navigate("/home")}>Home</button>
      </div>

      <div className="nav-right">
        <button className="btn-shiny" onClick={logout}>Logout</button>
      </div>
    </div>
  );
}

export default Navbar;