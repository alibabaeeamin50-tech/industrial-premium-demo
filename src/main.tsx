
import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";

import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/premium-polish.css";

const rootStyle = document.documentElement.style;
rootStyle.setProperty(
  "--asset-home-bricks",
  `url("${import.meta.env.BASE_URL}images/refractory-bricks.jpg")`,
);
rootStyle.setProperty(
  "--asset-home-castables",
  `url("${import.meta.env.BASE_URL}images/industrial-castables.jpg")`,
);

ReactDOM.createRoot(
  document.getElementById("root")!
).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
