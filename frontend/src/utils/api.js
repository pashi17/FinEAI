// src/utils/api.js
// Axios API layer — connects React frontend to Node.js backend

import axios from 'axios';

// Base URL — uses React's proxy (package.json "proxy": "http://localhost:5000")
const API = axios.create({
  baseURL: '/api',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request if available
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('finedu_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ── Study ────────────────────────────────────────────────────────────────────
export const generateStudyPlan = (data) => API.post('/study/generate', data);
export const getStudyHistory   = (userId) => API.get(`/study/history/${userId}`);

// ── Finance ──────────────────────────────────────────────────────────────────
export const generateFinancePlan = (data) => API.post('/finance/generate', data);

// ── Goal ─────────────────────────────────────────────────────────────────────
export const generateGoalPlan = (data) => API.post('/goal/generate', data);

// ── Chat ─────────────────────────────────────────────────────────────────────
export const sendChatMessage = (data) => API.post('/chat/message', data);

// ── Auth ─────────────────────────────────────────────────────────────────────
export const registerUser = (data) => API.post('/user/register', data);
export const loginUser    = (data) => API.post('/user/login', data);

export default API;
