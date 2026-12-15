import axios from "axios";
import { logout, tokenRefreshed } from "../features/auth/authSlice";

const baseURL = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");
const API = axios.create({ baseURL, headers: { "Content-Type": "application/json" } });
let store;
let refreshPromise = null;
export const injectStore = (value) => { store = value; };

API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

API.interceptors.response.use((response) => response, async (error) => {
  const request = error.config;
  if (error.response?.status !== 401 || !request || request._retry ||
      /^\/auth\/(login|register|refresh)(?:\?|$)/.test(request.url || "")) {
    return Promise.reject(error);
  }
  request._retry = true;
  const refreshToken = localStorage.getItem("refreshToken");
  if (!refreshToken) {
    store?.dispatch(logout());
    window.location.href = "/login";
    return Promise.reject(error);
  }
  if (!refreshPromise) {
    refreshPromise = axios.post(`${baseURL}/auth/refresh`, { refreshToken })
      .then(({ data }) => {
        if (!data.accessToken || !data.refreshToken) throw new Error("Invalid refresh response");
        store?.dispatch(tokenRefreshed({ token: data.accessToken, refreshToken: data.refreshToken }));
        return data.accessToken;
      })
      .finally(() => { refreshPromise = null; });
  }
  try {
    const token = await refreshPromise;
    request.headers.Authorization = `Bearer ${token}`;
    return API(request);
  } catch (refreshError) {
    store?.dispatch(logout());
    window.location.href = "/login";
    return Promise.reject(refreshError);
  }
});

export default API;
