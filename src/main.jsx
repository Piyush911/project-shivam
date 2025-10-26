import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import LP1 from "./pages/LP1";
import LP2 from "./pages/LP2";
import "./index.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<App />} />
      <Route path="/university-a" element={<LP1 />} />
      <Route path="/university-b" element={<LP2 />} />
    </Routes>
  </BrowserRouter>
);
