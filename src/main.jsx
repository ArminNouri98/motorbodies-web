import React from "react";
import { createRoot } from "react-dom/client";
import MotorBodies from "./MotorBodies.jsx";

const root = createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <MotorBodies />
  </React.StrictMode>
);
