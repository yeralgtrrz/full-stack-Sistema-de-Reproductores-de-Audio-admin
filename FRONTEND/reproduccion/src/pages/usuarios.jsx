import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Menu from '../components/menu';
import '../styles/usuarios.css';

export default function Usuarios() {
  const [listaUsuarios, setListaUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);

  useEffect(() => {
    const cargarUsuarios = async () => {
      try {
        const respuesta = await axios.get('http://127.0.0.1:8000/api/usuario/listado_usuarios/');
        setListaUsuarios(respuesta.data);
      } catch (error) {
        console.error("Error al cargar usuarios:", error);
      } finally {
        setCargando(false);
      }
    };

    cargarUsuarios();
  }, []);

  return (
    <div className='pg-usuarios'>
      <div className="menu-container">
        <Menu />
      </div>

      <div className='container-body-usuarios'>
        <h1>Amigos / Comunidad</h1>
        <p>Lista de usuarios</p>

        {cargando ? (
          <p>Cargando usuarios...</p>
        ) : listaUsuarios.length === 0 ? (
          <p>No hay usuarios registrados.</p>
        ) : (
          <ul className="lista-usuarios">
            {listaUsuarios.map((usuario) => (
              <li key={usuario.id_persona}>
                {usuario.id_persona} — {usuario.nombre_usuario} — {usuario.nombres}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
