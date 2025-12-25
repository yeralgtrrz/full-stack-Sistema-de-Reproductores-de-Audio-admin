import React from 'react';

export default function lista_artistas({ imagen, audio, texto }) {
  return (
    <div className='content-cartillas'>
      <h1>Cartillas</h1>

      {imagen && <img src={imagen} alt="Cartilla" className="imagen-cartilla" />}

      {texto && <p>{texto}</p>}

      {audio && (
        <audio controls>
          <source src={audio} type="audio/mpeg" />
          Tu navegador no soporta la reproducción de audio.
        </audio>
      )}
    </div>
  );
}
