import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditProduct() {
    const { id } = useParams();
    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const navigate = useNavigate();

    useEffect(() => {
        getProductById();
    }, []);

    const getProductById = async () => {
        try {
            const res = await axios.get(`http://localhost:8080/api/products/${id}`);
            setName(res.data.name);
            setPrice(res.data.price);
        } catch (error) {
            console.error("Error al obtener producto:", error);
        }
    };

    const updateProduct = async (e) => {
        e.preventDefault();
        try {
            await axios.put(`http://localhost:8080/api/products/${id}`, { name, price });
            navigate("/");
        } catch (error) {
            console.error("Error al actualizar producto:", error);
        }
    };

    return (
        <div className="container mt-4">
            <h2>Editar Producto</h2>
            <form onSubmit={updateProduct}>
                <div className="mb-3">
                    <label className="form-label">Nombre</label>
                    <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
                </div>
                <div className="mb-3">
                    <label className="form-label">Precio</label>
                    <input type="number" className="form-control" value={price} onChange={(e) => setPrice(e.target.value)} required />
                </div>
                <button type="submit" className="btn btn-primary">Actualizar</button>
            </form>
        </div>
    );
}

export default EditProduct;
