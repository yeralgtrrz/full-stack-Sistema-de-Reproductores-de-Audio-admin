import React from 'react'
import { getAudios } from '../api/audios'
export default function listado_usuarios() {

    const lista = async() => {
        const response = await getAudios();
        console.log(response.data);
    }
    return (
        <div>
        <h1>Lista de elementos</h1>
        <ul>
            <li>Elemento 1</li>
            <li>Elemento 2</li>
            <li>Elemento 3</li>
        </ul>
        </div>
    )

}
