import { FaLock, FaUser } from "react-icons/fa";
import { MdMenu } from "react-icons/md";
import { AiFillHome } from "react-icons/ai";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";

function Login() {
    const [usuario, setUsuario] = useState("");
  const [contrasena, setContrasena] = useState("");
  const navigate = useNavigate();

  const manejarLogin = async (e) => {
    e.preventDefault();
  try {
      const respuesta = await fetch("http://127.0.0.1:8000/api/usuario/login_api/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: usuario,
          password: contrasena,
        }),
      });

      const datos = await respuesta.json();

      if (datos.existe) {

        localStorage.setItem("id_usuario", datos.id);
        navigate("/principal");
      } else {
        alert("Credenciales incorrectas");
      }
  } catch (error) {
      console.error("Error al conectar con la API:", error);
    }
  };
  return (
    <div className="login-container">
      <form className="login-form" onSubmit={manejarLogin}>  
        <h1>login</h1>
        <div className="input-box">
          <input type="text" placeholder="nombre de usuario" value={usuario} onChange={(e) => setUsuario(e.target.value)} required/>
          <FaUser className="icon" />
        </div>
        <div className="input-box">
          <input type="password" placeholder="contraseña"  value={contrasena} onChange={(e) => setContrasena(e.target.value)} required/>
          <FaLock className="icon" />
        </div>
        <div className="remenber_forgot">
          <label><input type="Checkbox" />Recuerdame</label>
        </div>
        <div className="btn-group">
          <button type="submit" className="btn">Acceder</button>
          <button type="button" className="btn" onClick={() => navigate("/registro")}>Registrarse</button>
        </div>
      </form>
    </div>
  );
}
export default Login;
