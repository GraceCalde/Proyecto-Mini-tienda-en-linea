import React, { useState } from "react";
import "./App.css";
import Login from "./components/Login";
import Catalogo from "./components/Catalogo";
import Carrito from "./components/Carrito";
import Ordenes from "./components/Ordenes";

export default function App() {
  const [userId, setUserId] = useState(localStorage.getItem("userId") || null);
  const [currentView, setCurrentView] = useState("catalogo");
  const [carrito, setCarrito] = useState([]);

  const handleLoginSuccess = (id) => {
    setUserId(id);
    setCurrentView("catalogo");
  };

  const handleLogout = () => {
    localStorage.removeItem("userId");
    setUserId(null);
    setCarrito([]);
  };

  const agregarAlCarrito = (producto, cantidad) => {
    setCarrito((prevCarrito) => {
      const existe = prevCarrito.find(item => item.id === producto.id);
      if (existe) {
        return prevCarrito.map(item => 
          item.id === producto.id 
            ? { ...item, cantidad: item.cantidad + cantidad } 
            : item
        );
      }
      return [...prevCarrito, { ...producto, cantidad }];
    });
    alert(`¡Agregado al carrito: ${cantidad} x ${producto.nombre}!`);
  };

  const limpiarCarrito = () => {
    setCarrito([]);
    setCurrentView("ordenes"); // Redirige automáticamente al historial tras comprar
  };

  if (!userId) {
    return <Login onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div>
      <nav className="navbar">
        <div className="nav-brand">Mini Tienda de Postres</div>
        <div className="nav-links">
          <button 
            className={currentView === "catalogo" ? "active" : ""} 
            onClick={() => setCurrentView("catalogo")}
          >
            Catálogo
          </button>
          <button 
            className={currentView === "carrito" ? "active" : ""} 
            onClick={() => setCurrentView("carrito")}
          >
            Carrito ({carrito.reduce((acc, item) => acc + item.cantidad, 0)})
          </button>
          <button 
            className={currentView === "ordenes" ? "active" : ""} 
            onClick={() => setCurrentView("ordenes")}
          >
            Mis Órdenes
          </button>
          <button className="logout-btn" onClick={handleLogout}>
            Salir
          </button>
        </div>
      </nav>

      <main style={{ padding: "40px" }}>
        {currentView === "catalogo" && (
          <Catalogo agregarAlCarrito={agregarAlCarrito} />
        )}
        
        {currentView === "carrito" && (
          <Carrito 
            carrito={carrito} 
            limpiarCarrito={limpiarCarrito} 
            userId={userId} 
          />
        )}
        
        {/* Renderizado dinámico de la vista de órdenes pasadas */}
        {currentView === "ordenes" && (
          <Ordenes userId={userId} />
        )}
      </main>
    </div>
  );
}