import axios from 'axios';

const api_artistas = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/produccion/artistas/',
});

export const getArtistas = () => api_artistas.get('/');