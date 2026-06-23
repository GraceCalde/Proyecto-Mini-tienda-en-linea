import React, { useState, useEffect } from "react";
import { db } from "../firebaseConfig";
import { collection, getDocs } from "firebase/firestore";

export default function Catalogo({ agregarAlCarrito }) {
    const [productos, setProductos] = useState([]);
    const [cantidades, setCantidades] = useState({});
    const [loading, setLoading] = useState(true);

useEffect(() => {
    const obtenerProductos = async () => {
    try {
    const querySnapshot = await getDocs(collection(db, "productos"));
    const lista = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
        }));
        setProductos(lista);

        
    const cantsIniciales = {};
        lista.forEach(prod => {
        cantsIniciales[prod.id] = 1;
        });
        setCantidades(cantsIniciales);
    } catch (error) {
        console.error("Error al traer productos: ", error);
    } finally {
        setLoading(false);
        }   
    };

    obtenerProductos();
    }, []);

    const handleCantidadChange = (id, valor) => {
    const num = parseInt(valor);
    if (num >= 1) {
        setCantidades(prev => ({ ...prev, [id]: num }));
    }
    };

    if (loading) return <div className="loading-text">Cargando catálogo elegante...</div>;

    return (
    <div className="catalogo-grid">
        {productos.map(producto => (
        <div key={producto.id} className="producto-card">
            <img src={producto.imagen} alt={producto.nombre} className="producto-img" />
            <div className="producto-info">
            <h3>{producto.nombre}</h3>
            <p className="producto-precio">Q {producto.precio.toFixed(2)}</p>
            
            {/* Requerimiento: Permitir seleccionar cantidad mediante un campo numérico */}
            <div className="cantidad-control">
                <label>Cantidad:</label>
                <input
                type="number"
                min="1"
                value={cantidades[producto.id] || 1}
                onChange={(e) => handleCantidadChange(producto.id, e.target.value)}
                />
            </div>

            <button 
                className="btn-agregar"
                onClick={() => agregarAlCarrito(producto, cantidades[producto.id] || 1)}
            >
                Agregar al Carrito
            </button>
            </div>
        </div>
        ))}
    </div>
    );
}