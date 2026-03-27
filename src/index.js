import React from "react";
import ReactDOM from "react-dom/client";
import MyComponent from "./app";

import "./styles/global.css";
import "./styles/home.css";
import "./styles/login.css";

const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <MyComponent />
);