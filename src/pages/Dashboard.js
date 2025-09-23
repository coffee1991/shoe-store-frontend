import React, { useState } from "react";
import ProductList from "./components/ProductList";
import ProductForm from "./components/ProductForm";
import "bootstrap/dist/css/bootstrap.min.css";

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
      {/* Navbar */}
      <nav className="navbar navbar-dark bg-dark">
        <div className="container-fluid">
          <span className="navbar-brand mb-0 h1">Zapatería</span>
          <button className="btn btn-outline-light">Cerrar sesión</button>
        </div>
      </nav>

      <div className="container mt-4">
        {/* Formulario */}
        <div className="card shadow-sm mb-4">
          <div className="card-header bg-primary text-white">
            <h5 className="mb-0">{productToEdit ? "Editar Producto" : "Nuevo Producto"}</h5>
          </div>
          <div className="card-body">
            <ProductForm productToEdit={productToEdit} onSave={reload} />
          </div>
        </div>

        {/* Tabla de productos */}
        <div className="card shadow-sm">
          <div className="card-header bg-secondary text-white">
            <h5 className="mb-0">Lista de Productos</h5>
          </div>
          <div className="card-body">
            <ProductList onEdit={handleEdit} />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
