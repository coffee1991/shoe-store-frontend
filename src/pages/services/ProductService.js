import api from "../../AxiosConfig";

class ProductService {
  // Obtener todos los productos
  getProducts() {
    return api.get("/api/products");
  }

  // Crear un nuevo producto
  addProduct(product) {
    return api.post("/api/products", product);
  }

  // Actualizar un producto existente
  updateProduct(id, product) {
    return api.put(`/api/products/${id}`, product);
  }

  // Eliminar un producto
  deleteProduct(id) {
    return api.delete(`/api/products/${id}`);
  }
}

// Exportamos una instancia lista para usar en los componentes
export default new ProductService();
