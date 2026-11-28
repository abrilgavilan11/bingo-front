import axios from 'axios';

let apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3001/api';
if (apiUrl && !apiUrl.startsWith('http')) {
  apiUrl = 'https://' + apiUrl;
}

const api = axios.create({
  baseURL: apiUrl,
});

export const getSpotifyLoginUrl = () => {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return `${apiUrl}/spotify/login?frontend_origin=${encodeURIComponent(origin)}`;
};

export const fetchPlaylist = async (url, accessToken = null) => {
  try {
    const response = await api.post('/spotify/playlist', { url, accessToken });
    return response.data;
  } catch (error) {
    const err = new Error(error.response?.data?.error || 'Error conectando con el servidor');
    err.code = error.response?.data?.code;
    err.status = error.response?.status;
    throw err;
  }
};

export const createGame = async (cards, gridSize) => {
  try {
    const response = await api.post('/game', { cards, gridSize });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Error guardando sesión de bingo');
  }
};

export const claimCard = async (gameId) => {
  try {
    const response = await api.post(`/game/${gameId}/claim-card`);
    return response.data;
  } catch (error) {
    const err = new Error(error.response?.data?.error || 'No se pudo asignar un cartón');
    err.status = error.response?.status;
    throw err;
  }
};

export const getCard = async (gameId, cardId) => {
  try {
    const response = await api.get(`/game/${gameId}/card/${cardId}`);
    return response.data;
  } catch (error) {
    const err = new Error(error.response?.data?.error || 'Error recuperando cartón');
    err.status = error.response?.status;
    throw err;
  }
};

export default api;
