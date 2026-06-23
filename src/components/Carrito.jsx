import React, { useState } from "react";
import { db } from "../firebaseConfig";
import { collection, addDoc } from "firebase/firestore";

export default function Carrito({ carrito, limpiarCarrito, userId }) {
    const [enviando, setEnviando] = useState(false);

    const totalGeneral = carrito.reduce(
    (acc, item) => acc + item.precio * item.cantidad,
    0
    );

    const handleIngresarOrden = async () => {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío. Agrega unos postres primero.");
        return;
    }

setEnviando(true);
    try {
        const productosString = JSON.stringify(carrito);
        await addDoc(collection(db, "ordenes"), {
        productos: productosString,
        usuarioId: userId,          
        total: totalGeneral,       
        fecha: new Date().toLocaleString()
        });

    alert("¡Orden ingresada con éxito! Tu pedido ha sido registrado.");
        limpiarCarrito();
    } catch (error) {
        console.error("Error al registrar la orden:", error);
        alert("Hubo un problema al procesar tu orden.");
    }   finally {
        setEnviando(false);
    }
    };

    if (carrito.length === 0) {
    return (
        <div className="carrito-vacio">
            <h2>Tu Carrito de Compras</h2>
            <p>Aún no has agregado ninguna delicia. ¡Ve al catálogo!</p>
        </div>
    );
    }

    return (
        <div className="carrito-container">
            <h2>Tu Carrito de Compras</h2>
            <div className="carrito-tabla-wrapper">
            <table className="carrito-tabla">
            <thead>
            <tr>
                <th>Imagen</th>
                <th>Producto</th>
                <th>Precio Unitario</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                </tr>
                </thead>
                <tbody>
                {carrito.map((item) => (
                    <tr key={item.id}>
                    <td>
                    <img src={item.imagen} alt={item.nombre} className="carrito-mini-img" />
                </td>
                <td className="producto-nombre-td">{item.nombre}</td>
                <td>Q {item.precio.toFixed(2)}</td>
                <td>{item.cantidad}</td>
                {/* Requerimiento: Calcular automáticamente el subtotal por producto */}
                <td className="subtotal-text">
                  Q {(item.precio * item.cantidad).toFixed(2)}
                </td>
                </tr>
            ))}
        </tbody>
        </table>
    </div>

      {/* Requerimiento: Calcular automáticamente el total general */}
    <div className="carrito-resumen">
        <div className="total-box">
            <span>Total General:</span>
            <span className="total-precio">Q {totalGeneral.toFixed(2)}</span>
        </div>
        
        {/* Requerimiento: Botón para "Ingresar orden" */}
        <button 
            className="btn-orden" 
            onClick={handleIngresarOrden}
            disabled={enviando}
        >
            {enviando ? "Procesando pedido..." : "Ingresar Orden"}
        </button>
    </div>
    </div>
    );
}