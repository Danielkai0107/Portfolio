import React from "react";
import ReactDOM from "react-dom/client";
import "./styles/global.scss";
import App from "./App";


// Old links used the hash (/#/work/qport). Send them to the real address.
if (window.location.hash.startsWith("#/")) {
  window.history.replaceState(null, "", window.location.hash.slice(1));
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
