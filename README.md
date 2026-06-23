# Proyecto Final: Mini Tienda en Línea 
**Curso:** React Fundamentos  
**Grace Calderón       Carne 24006517**

Este proyecto consiste en el desarrollo de una aplicación web interactiva que simula el flujo completo de una tienda en línea de postres, aplicando los conceptos fundamentales de React y conectándose en tiempo real con una base de datos en la nube utilizando Firebase Firestore.

---

## Características del Proyecto

La aplicación cuenta con una interfaz simple, elegante y responsiva que implementa las siguientes vistas y flujos requeridos:

1. **Ingreso de Usuario (Login):** Control de acceso mediante correo electrónico. Valida si el usuario ya existe en Firestore o lo registra automáticamente, almacenando su ID único en el `localStorage` para persistir la sesión.
2. **Catálogo de Productos:** Despliegue de productos en tiempo real consumidos desde Firestore. Permite la selección dinámica de porciones mediante un campo numérico.
3. **Carrito de Compras:** Cálculo automatizado de subtotales por artículo y del total general de la compra. Al confirmar, la orden se guarda en la base de datos convirtiendo el arreglo de objetos a un formato de texto plano (`JSON.stringify`).
4. **Historial de Órdenes:** Espacio personalizado que extrae las compras del usuario conectado y decodifica la información del pedido mediante `JSON.parse` para renderizar el desglose visual (imagen, nombre, precio unitario y total).

---

## Estructura de la Base de Datos (Firestore)

Para el correcto funcionamiento del sistema, se configuraron tres colecciones principales en la consola de Firebase:
* `usuarios`: Almacena los correos de los clientes y genera sus IDs de seguimiento.
* `productos`: Colección global precargada con los postres, precios y URLs de imágenes.
* `ordenes`: Registro histórico enlazado al ID del usuario con la lista de productos serializada.

### Evidencia de la Base de Datos
A continuación, se adjunta la captura de pantalla de las colecciones creadas directamente en la consola de Firebase:

![Estructura de Colecciones en Firestore](./screens/productos.PNG)


---

## 🛠️ Tecnologías Utilizadas

* **React (v18+)** - Librería para la construcción de interfaces de usuario.
* **Vite** - Herramienta de construcción y entorno de desarrollo rápido.
* **Firebase Firestore** - Base de datos NoSQL en la nube para persistencia en tiempo real.
* **CSS3 Vanilla** - Estilos personalizados con un enfoque minimalista y limpio.

---

