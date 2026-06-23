import React, { useState, useEffect } from "react";
import { db } from "../firebaseConfig";
import { collection, query, where, getDocs, addDoc } from "firebase/firestore";

export default function Login({ onLoginSuccess }) {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);

    useEffect(() => {
    const savedUserId = localStorage.getItem("userId");
    if (savedUserId) {
    onLoginSuccess(savedUserId);
    }
    }, [onLoginSuccess]);

    const handleLogin = async (e) => {
    e.preventDefault();
    if (!email.trim()) return alert("Por favor, ingresa un correo válido.");

    setLoading(true);
    try {
        const usuariosRef = collection(db, "usuarios");
        const q = query(usuariosRef, where("correo", "==", email.trim().toLowerCase()));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
        const userDoc = querySnapshot.docs[0];
        localStorage.setItem("userId", userDoc.id); 
        onLoginSuccess(userDoc.id);
    } else {
        const newDoc = await addDoc(usuariosRef, {
            correo: email.trim().toLowerCase()
        });
        localStorage.setItem("userId", newDoc.id);
        onLoginSuccess(newDoc.id);
    }
    } catch (error) {
        console.error("Error al iniciar sesión:", error);
        alert("Hubo un error al conectar con el servidor.");
    }   finally {
        setLoading(false);
    }
    } ;

    return (
    <div className="auth-container">
        <div className="auth-card">
        <h2>Mini Tienda En Línea</h2> [cite: 5]
        <p>Ingresa tu correo electrónico para continuar</p> 
        <form onSubmit={handleLogin}>
        <input
            type="email"
            placeholder="ejemplo@correo.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
        /> 
        <button type="submit" disabled={loading}>
            {loading ? "Cargando..." : "Entrar a la tienda"}
        </button> 
        </form>
    </div>
    </div>
    );
}