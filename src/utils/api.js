import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:4000/api',
  withCredentials: true,
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    const message = error.response?.data?.message || error.response?.data?.error;

    const isTokenExpired =
      error.response?.status === 401 &&
      typeof message === 'string' &&
      message.toLowerCase().includes('jwt expired');

    if (isTokenExpired && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshResponse = await axios.post(
          'http://localhost:4000/api/auth/refresh',
          {},
          {
            withCredentials: true,
          }
        );

        const newAccessToken =
          refreshResponse.data.accessToken ||
          refreshResponse.data.token;

        if (!newAccessToken) {
          localStorage.removeItem('token');
          window.location.href = '/';
          return Promise.reject(error);
        }

        localStorage.setItem('token', newAccessToken);

        originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

        return api(originalRequest);
      } catch (refreshError) {
        localStorage.removeItem('token');
        window.location.href = '/';
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;