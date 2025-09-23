import React from "react";
import { Routes, Route } from "react-router-dom";

// Páginas
import Login from "./pages/components/login";
import Dashboard from "./pages/Dashboard"; // ahora está en su propio archivo

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;
