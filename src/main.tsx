import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { Preloader } from "./components/Preloader";
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Preloader />
    <App />
  </StrictMode>
);