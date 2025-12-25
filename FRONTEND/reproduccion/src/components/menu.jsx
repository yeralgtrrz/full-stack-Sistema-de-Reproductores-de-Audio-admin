import React from "react";
import '../styles/menu.css';
import { Link } from "react-router-dom";

export default function Menu() {
  const menuItems = [
    { nombre: "Inicio", ruta: "/principal" },
    { nombre: "Artistas", ruta: "/principal/artistas" },
    { nombre: "Usuarios", ruta: "/principal/usuarios" },
    { nombre: "Acerca de", ruta: "#" },
    { nombre: "Ajustes", ruta: "/principal/ajustes" },
  ];

  return (
    <nav>
      <ul>
        {menuItems.map((item, index) => (
          <li key={index}>
            <Link to={item.ruta}>{item.nombre}</Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
