import React, { useEffect, useState } from "react";
import ProductService from "../services/ProductService";

function ProductList({ onEdit }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    ProductService.getProducts().then((response) => {
      setProducts(response.data);
    });
  };

  const handleDelete = (id) => {
    ProductService.deleteProduct(id).then(() => loadProducts());
  };

  return (
    <div>
      <h2>Lista de Productos</h2>
      <table border="1" width="100%">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Precio</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>${p.price}</td>
              <td>
                <button onClick={() => onEdit(p)}>Editar</button>
                <button onClick={() => handleDelete(p.id)}>Eliminar</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;
