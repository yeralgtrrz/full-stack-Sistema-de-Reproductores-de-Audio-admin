import axios from 'axios';

const api_personas = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/usuario/personas/',
});

export const getPersonas = () => api_personas.get('/');
export const postPersona = (data) => api_personas.post('/', data);

const api_usuarios = axios.create({
  baseURL: 'http://127.0.0.1:8000/api/usuario/usuarios/',
});

export const getUsuarios = () => api_usuarios.get('/');
export const postUsuario = (data) => api_usuarios.post('/', data);
