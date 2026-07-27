import api, { setToken, getToken } from './api';

const USER_KEY = 'userData';

export async function signup({ name, email, phone, password }) {
  const data = await api.post('/auth/signup', { name, email, phone, password });
  setToken(data.token);
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  return data.user;
}

export async function login({ email, password }) {
  const data = await api.post('/auth/login', { email, password });
  setToken(data.token);
  localStorage.setItem(USER_KEY, JSON.stringify(data.user));
  return data.user;
}

export async function getMe() {
  return api.get('/auth/me', { auth: true });
}

export function logout() {
  setToken(null);
  localStorage.removeItem(USER_KEY);
}

export function getStoredUser() {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export function isAuthenticated() {
  return Boolean(getToken());
}
