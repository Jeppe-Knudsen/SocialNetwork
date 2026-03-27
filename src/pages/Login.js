import React, { useState } from "react";
import { auth } from "../assets/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleAuth = async (type) => {
    try {
      if (type === "login") {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        await createUserWithEmailAndPassword(auth, email, password);
      }
      navigate("/home");
    } catch (err) {
      alert("Der opstod en fejl: " + err.message);
    }
  };

  /*const login = async () => {
    await signInWithEmailAndPassword(auth, email, password);
    navigate("/home");
  };

  const signup = async () => {
    await createUserWithEmailAndPassword(auth, email, password);
    navigate("/home");
  };*/

  return (
    <div className="login-wrapper">
      <div className="login-box">
        <h2>Welcome</h2>
        <input
          type="email"
          placeholder="Email"
          value={email} 
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="btn-shiny" onClick={() => handleAuth("login")}>Login</button>
        <button className="btn-shiny" onClick={() => handleAuth("signup")}>Signup</button>
      </div>
    </div>
  );
}

export default Login;
