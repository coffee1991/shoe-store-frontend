import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/components/login";
import ProductList from "./pages/components/ProductList";
import ProductForm from "./pages/components/ProductForm";

function Dashboard() {
  const [productToEdit, setProductToEdit] = useState(null);

  const handleEdit = (product) => {
    setProductToEdit(product);
  };

  const reload = () => {
    setProductToEdit(null);
  };

  return (
    <div>
      <h1>Dashboard - Zapatería</h1>
      <ProductForm productToEdit={productToEdit} onSave={reload} />
      <ProductList onEdit={handleEdit} />
    </div>
  );
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
    </Routes>
  );
}

export default App;
