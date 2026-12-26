import axios from 'axios';

export const apiInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000,
});

apiInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.message || error.message || 'Произошла ошибка при обращении к серверу';

    const normalizedMessage = Array.isArray(message) ? message.join(', ') : message;

    return Promise.reject(new Error(normalizedMessage));
  },
);
