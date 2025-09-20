import React, { useState, useEffect } from "react";
import ProductService from "../services/ProductService";

function ProductForm({ productToEdit, onSave }) {
  const [product, setProduct] = useState({ name: "", price: "" });

  useEffect(() => {
    if (productToEdit) {
      setProduct(productToEdit);
    }
  }, [productToEdit]);

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (product.id) {
      ProductService.updateProduct(product.id, product).then(onSave);
    } else {
      ProductService.addProduct(product).then(onSave);
    }

    setProduct({ name: "", price: "" });
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{product.id ? "Editar Producto" : "Nuevo Producto"}</h2>
      <input
        type="text"
        name="name"
        value={product.name}
        onChange={handleChange}
        placeholder="Nombre"
        required
      />
      <input
        type="number"
        name="price"
        value={product.price}
        onChange={handleChange}
        placeholder="Precio"
        required
      />
      <button type="submit">Guardar</button>
    </form>
  );
}

export default ProductForm;
