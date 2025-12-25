import React from 'react'
import Menu from '../components/menu.jsx'
import '../styles/principal.css'

export default function Principal() {
  return (
    <div className="principal-container">
      <div className="menu-container">
        <Menu />
      </div>
      <div className='container-body'>
        <div className='body-content'>
          <p>Contenido Principal</p>
          <p>ID del usuario: {localStorage.getItem("id_usuario")}</p>
        </div>

      </div>
    </div>
  )
}
