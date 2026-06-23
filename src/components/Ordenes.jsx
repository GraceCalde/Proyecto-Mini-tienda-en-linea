import React, { useState, useEffect } from "react";
import { db } from "../firebaseConfig";
import { collection, query, where, getDocs } from "firebase/firestore";

export default function Ordenes({ userId }) {
  const [ordenes, setOrdenes] = useState([]);
  const [loading, setLoading] = useState(true);

  // 1. Cargar las órdenes de Firestore filtradas por el ID del usuario actual
useEffect(() => {
    const obtenerOrdenes = async () => {
      try {
        const ordenesRef = collection(db, "ordenes");
        const q = query(ordenesRef, where("usuarioId", "==", userId));
        const querySnapshot = await getDocs(q);

        const listaOrdenes = querySnapshot.docs.map((doc) => {
          const datos = doc.data();
          
          let productosParseados = [];
          try {
            productosParseados = JSON.parse(datos.productos);
          } catch (e) {
            console.error("Error al parsear los productos de la orden:", e);
          }

          return {
            id: doc.id,
            fecha: datos.fecha || "Fecha no disponible",
            total: datos.total || 0,
            productos: productosParseados, // El arreglo ya reconstruido
          };
        });

        setOrdenes(listaOrdenes);
      } catch (error) {
        console.error("Error al traer las órdenes:", error);
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      obtenerOrdenes();
    }
  }, [userId]);

  if (loading) return <div className="loading-text">Cargando tus órdenes pasadas...</div>;

  if (ordenes.length === 0) {
    return (
      <div className="ordenes-vacias">
        <h2>Mis Órdenes</h2>
        <p>Aún no has realizado ninguna compra. ¡Tu historial aparecerá aquí!</p>
      </div>
    );
  }

  return (
    <div className="ordenes-container">
      <h2>Mis Órdenes Pasadas 📄</h2>
      <p className="ordenes-sub">Historial de postres ordenados</p>

      {ordenes.map((orden) => (
        <div key={orden.id} className="orden-card">
          {/* Encabezado de la Orden */}
          <div className="orden-header">
            <div>
              <p className="orden-id"><strong>Código de Orden:</strong> {orden.id}</p>
              <p className="orden-fecha">{orden.fecha}</p>
            </div>
            {/* Requerimiento 3: Mostrar el total por orden generada [cite: 23] */}
            <div className="orden-total-box">
              <span>Total de la Orden:</span>
              <span className="orden-total-monto">Q {orden.total.toFixed(2)}</span>
            </div>
          </div>

          {/* Lista de productos dentro de esta orden específica */}
          <div className="orden-productos-list">
            {orden.productos.map((prod, index) => (
              <div key={index} className="orden-producto-item">
                {/* Requerimiento 3: Mostrar imagen del producto [cite: 22] */}
                <img src={prod.imagen} alt={prod.nombre} className="orden-prod-img" />
                
                <div className="orden-prod-detalles">
                  {/* Requerimiento 3: Mostrar nombre del producto [cite: 22] */}
                  <h4 className="orden-prod-nombre">{prod.nombre}</h4>
                  {/* Requerimiento 3: Mostrar precio individual y la cantidad [cite: 22] */}
                  <p className="orden-prod-meta">
                    {prod.cantidad} unidad(es) x Q {prod.precio.toFixed(2)}
                  </p>
                </div>
                
                <div className="orden-prod-subtotal">
                  Q {(prod.precio * prod.cantidad).toFixed(2)}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}