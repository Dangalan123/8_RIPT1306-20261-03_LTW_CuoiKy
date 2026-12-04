import axios from 'axios';

export const SESSION_KEY = 'nt_auth_session';

export const getStoredSession = () => {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
};

const baseURL = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : '/api';

const api = axios.create({ baseURL });
api.interceptors.request.use((config) => {
  const token = getStoredSession()?.token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
api.interceptors.response.use(
  (res) => res,
  (error) => {
    const isLoginCall = String(error.config?.url || '').startsWith('/auth/login');
    if (error.response?.status === 401 && !isLoginCall && getStoredSession()) {
      localStorage.removeItem(SESSION_KEY);
      window.location.assign('/login');
    }
    return Promise.reject(error);
  }
);
export const getApiError = (error) => ({
  message: error?.response?.data?.message || 'Không kết nối được máy chủ. Vui lòng thử lại.',
  errors: error?.response?.data?.errors || {},
});

export default api;
