import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import "./styles.css";
import "./skins/skin-base.css";
import "./skins/skin-a.css";
import "./skins/skin-b.css";
import { getAccessToken } from "./api";
import { applySkin, getCachedSkin } from "./skins/skin";

applySkin(getAccessToken() ? getCachedSkin() : "default");

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
