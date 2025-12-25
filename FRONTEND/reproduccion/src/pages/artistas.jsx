import { useEffect, useState } from 'react';
import Menu from '../components/menu';
import '../styles/artistas.css';
import { getArtistas } from '../api/artistas';


export default function artistas() {

  const [artistas, setArtistas] = useState([]);

  useEffect(() => {
    const listarArtistas = async () => {
      try {
        const response = await getArtistas();
        setArtistas(response.data); // Guardamos los artistas en el estado
      } catch (error) {
        console.error('Error al obtener artistas:', error);
      }
    };
    listarArtistas();
  }, []); 
  
  return (
    <div className='pg-artistas'>
      <div className="menu-container">
        <Menu />
      </div>
      <div className='container-body-artistas'>
         <h1>Artistas</h1>
      <p>Lista de artistas...</p>
      </div>
    </div>
  )
}
