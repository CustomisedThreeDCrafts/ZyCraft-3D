import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import App from "./App";
import FamilyStatue from "./FamilyStatue";
import AnniversaryStatue from "./AnniversaryStatue";
import Layout from "./Layout";
import "./index.css";
// import "./preloadModels";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route
  path="/"
  element={
    <Layout>
      <App />
    </Layout>
  }
/>

<Route
  path="/family"
  element={
    <Layout>
      <FamilyStatue />
    </Layout>
  }
/>

      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
