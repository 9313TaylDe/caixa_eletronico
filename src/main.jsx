import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Caixa_eletronico from "./App.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Caixa_eletronico />
  </StrictMode>
);
