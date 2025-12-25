import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Menu from '../components/menu';
import '../styles/ajustes.css';
import { useNavigate } from "react-router-dom";

export default function Ajustes() {
  const idUsuario = localStorage.getItem("id_usuario");
  const navegar = useNavigate();
  const [persona, setPersona] = useState({
    nombres: "",
    paterno: "",
    materno: "",
    email: "",
    telefono: "",
    fecha_nacimiento: "",
  });

  const [personaOriginal, setPersonaOriginal] = useState(null);

  const [usuario, setUsuario] = useState({
    nombre_usuario: "",
    contraseña: "",
  });

  // --- Cargar datos al inicio ---
  useEffect(() => {
    const fetchPersona = async () => {
      try {
        const res = await axios.get(`http://127.0.0.1:8000/api/usuario/personas/${idUsuario}/`);
        setPersona(res.data);
        setPersonaOriginal(res.data); // guardamos copia original
      } catch (error) {
        console.error(error);
      }
    };

    const fetchUsuario = async () => {
      try {
        const res = await axios.get(`http://127.0.0.1:8000/api/usuario/usuarios/${idUsuario}/`);
        setUsuario(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchPersona();
    fetchUsuario();
  }, [idUsuario]);

  // --- Manejadores de cambio ---
  const handlePersonaChange = (e) => {
    setPersona({ ...persona, [e.target.name]: e.target.value });
  };

  const handleUsuarioChange = (e) => {
    setUsuario({ ...usuario, [e.target.name]: e.target.value });
  };

  // --- Guardar solo cambios de persona ---
  const guardarPersona = async () => {
    try {
      if (!personaOriginal) return;

      // Creamos objeto solo con campos modificados
      const cambios = {};
      Object.keys(persona).forEach(key => {
        if (persona[key] !== personaOriginal[key]) {
          cambios[key] = persona[key];
        }
      });

      if (Object.keys(cambios).length === 0) {
        alert("No hay cambios que actualizar");
        return;
      }

      await axios.patch(`http://127.0.0.1:8000/api/usuario/personas/${idUsuario}/`, cambios);
      alert("Datos personales actualizados correctamente ✅");

      // Actualizamos la copia original
      setPersonaOriginal({ ...persona });
    } catch (error) {
      console.error(error);
      alert("Error al actualizar los datos personales ❌");
    }
  };
  const eliminar = async () => {
    try {
      await axios.delete(`http://127.0.0.1:8000/api/usuario/usuarios/${idUsuario}/`);
      navegar("/");
    }
    catch (error) {
      alert("Error al eliminar la cuenta ❌");
    }
  };
  // --- Guardar solo cambios de usuario ---
  const guardarUsuario = async () => {
    try {
      // Para simplificar, enviamos todos los campos que existen en usuario
      await axios.patch(`http://127.0.0.1:8000/api/usuario/usuarios/${idUsuario}/`, usuario);
      alert("Datos de usuario actualizados correctamente ✅");
    } catch (error) {
      console.error(error);
      alert("Error al actualizar los datos de usuario ❌");
    }
  };

  return (
    <div className='page-ajustes'>
      <div className="menu-container">
        <Menu />
      </div>

      <div className='container-body-ajustes'>
        <div className='body-content-formulario'>
          <form onSubmit={(e) => e.preventDefault()}>
            <h1>Cambiar Datos Personales</h1>

            <input type="text" name="nombres" placeholder="Nombres" value={persona.nombres} onChange={handlePersonaChange} />

            <div className="input-row">
              <input type="text" name="paterno" placeholder="Apellido Paterno" value={persona.paterno} onChange={handlePersonaChange} />
              <input type="text" name="materno" placeholder="Apellido Materno" value={persona.materno} onChange={handlePersonaChange} />
            </div>

            <input type="email" name="email" placeholder="Correo Electrónico" value={persona.email} onChange={handlePersonaChange} />
            <input type="text" name="telefono" placeholder="Teléfono" value={persona.telefono} onChange={handlePersonaChange} />
            <input type="date" name="fecha_nacimiento" value={persona.fecha_nacimiento} onChange={handlePersonaChange} />

            <button type="button" onClick={guardarPersona}>Guardar datos personales</button>
          </form>

          <form onSubmit={(e) => e.preventDefault()}>
            <h1>Cambiar Datos de Usuario</h1>

            <input type="text" name="nombre_usuario" placeholder="Nombre de usuario" value={usuario.nombre_usuario} onChange={handleUsuarioChange} />
            <input type="password" name="contraseña" placeholder="Contraseña" value={usuario.contraseña} onChange={handleUsuarioChange} />

            <button type="button" onClick={guardarUsuario}>Guardar datos de usuario</button>
          </form>
        </div>
        <div className='boton-eliminar'>
          <button type="button" onClick={eliminar}> eliminar cuenta</button>
        </div>
        
      </div>
    </div>
  );
}
