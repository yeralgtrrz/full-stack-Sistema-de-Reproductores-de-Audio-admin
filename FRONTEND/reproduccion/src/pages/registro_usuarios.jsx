import React, { useState } from "react";
import "../styles/registro_usuario.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { postPersona, postUsuario } from '../api/usuarios';

  
export default function registro_usuarios() {
    const [registroPersona, setRegistroPersona] = useState(true);
  const [registroUsuario, setRegistroUsuario] = useState(false);
  const [persona, setPersona] = useState({
    nombres: "",
    paterno: "",
    materno: "",
    correo: "",
    telefono: "",
    fecha_nacimiento: "",
  });
  const [usuario, setUsuario] = useState({
    nombre_usuario: "",
    contraseña: "",
  });
  const [mensajeError, setMensajeError] = useState("");
  const navegar = useNavigate();

  const cambiarPersona = (e) => {
    const { name, value } = e.target;
    setPersona({ ...persona, [name]: value });
  };

  const cambiarUsuario = (e) => {
    const { name, value } = e.target;
    setUsuario({ ...usuario, [name]: value });
  };

  const siguiente = (e) => {
    e.preventDefault();
    localStorage.setItem("personaTemporal", JSON.stringify(persona));
    setRegistroPersona(false);
    setRegistroUsuario(true);
  };

const guardar = async (e) => {
  e.preventDefault();
  setMensajeError("");

  try {
    // 1️⃣ Verificar si el nombre de usuario ya existe
    const respuestaVerificacion = await axios.post(
      "http://127.0.0.1:8000/api/usuario/verificar_al_crear/",
      { usuario_entrante: usuario.nombre_usuario }
    );

    if (respuestaVerificacion.data.existe) {
      setMensajeError("El nombre del usuario ya está en uso. Cambia el nombre de usuario.");
      return;
    }

    // 2️⃣ Recuperar la persona desde localStorage
    const personaTemporal = JSON.parse(localStorage.getItem("personaTemporal"));

    // 3️⃣ Crear Persona y Usuario en un solo POST usando tu endpoint
    const respuesta = await axios.post(
      "http://127.0.0.1:8000/api/usuario/crear_persona_y_usuario/",
      {
        persona: {
          nombres: personaTemporal.nombres,
          paterno: personaTemporal.paterno,
          materno: personaTemporal.materno,
          email: personaTemporal.correo,
          telefono: personaTemporal.telefono,
          fecha_nacimiento: personaTemporal.fecha_nacimiento,
        },
        usuario: {
          nombre_usuario: usuario.nombre_usuario,
          contraseña: usuario.contraseña,
          fecha_registro: new Date().toISOString().split("T")[0],
        },
      }
    );

    // 4️⃣ Verificar el success del backend y alertar
    if (respuesta.data.success) {
      alert("¡Registro creado exitosamente!");
    }

    // 5️⃣ Guardar localmente (opcional)
    const usuariosGuardados = JSON.parse(localStorage.getItem("usuarios")) || [];
    const nuevoRegistro = { persona: personaTemporal, usuario: usuario };
    usuariosGuardados.push(nuevoRegistro);
    localStorage.setItem("usuarios", JSON.stringify(usuariosGuardados));
    localStorage.removeItem("personaTemporal");

    // 6️⃣ Redirigir
    navegar("/");

  } catch (error) {
    console.error("Error al enviar datos al backend:", error);
    setMensajeError("Hubo un error al enviar los datos al backend");
  }
};

 
  return (
    <div className="registro-us_per-container">
      {registroPersona && (
        <div className="persona-container">
          <form className="persona-form" onSubmit={siguiente}>
            <h1>Registrar Persona</h1>
            <input  type="text"  name="nombres"  placeholder="Nombres"  value={persona.nombres}  onChange={cambiarPersona}  required/>
            <div className="input-row">
              <input  type="text"  name="paterno"  placeholder="Apellido Paterno"  value={persona.paterno}  onChange={cambiarPersona}  required/>
              <input  type="text"  name="materno"  placeholder="Apellido Materno"  value={persona.materno}  onChange={cambiarPersona}  required/>
            </div>
            <input  type="email"  name="correo"  placeholder="Correo Electrónico"  value={persona.correo}  onChange={cambiarPersona}  required/>
            <input  type="text"  name="telefono"  placeholder="Teléfono"  value={persona.telefono}  onChange={cambiarPersona}  required/>
            <input  type="date"  name="fecha_nacimiento"  value={persona.fecha_nacimiento}  onChange={cambiarPersona}  required/>
            <button type="submit">Siguiente</button>
          </form>
        </div>
      )}

      {registroUsuario && (
        <div className="usuario-container">
          <form className="usuario-form" onSubmit={guardar}>
            <h1>Registrar Usuario</h1>
            <input  type="text"  name="nombre_usuario"  placeholder="Nombre de usuario"  value={usuario.nombre_usuario}  onChange={cambiarUsuario}  required/>
            <input  type="password"  name="contraseña"  placeholder="Contraseña"  value={usuario.contraseña}  onChange={cambiarUsuario}  required/>
            {mensajeError && <p style={{ color: "red" }}>{mensajeError}</p>}
            <button type="submit">Guardar</button>
          </form>
        </div>
      )}
    </div>
  );
}