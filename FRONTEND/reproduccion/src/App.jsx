import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Registro from './pages/registro_usuarios.jsx';
import Login from './pages/login.jsx';
import Principal from './pages/principal.jsx';
import Ajustes from './pages/ajustes.jsx';
import Usuarios from './pages/usuarios.jsx';
import Artistas from './pages/artistas.jsx';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/principal" element={<Principal />} />
        <Route path='/principal/ajustes' element={<Ajustes/>}/>
        <Route path='/principal/usuarios' element={<Usuarios/>}/>
        <Route path='/principal/artistas' element={<Artistas/>}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;