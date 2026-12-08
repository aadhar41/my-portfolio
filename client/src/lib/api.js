const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');
const TOKEN_KEY = 'portfolio_admin_token';

export function getToken() {
  return localStorage.getItem(TOKEN_KEY) || '';
}

export function setToken(token) {
  if (token) localStorage.setItem(TOKEN_KEY, token);
  else localStorage.removeItem(TOKEN_KEY);
}

export async function apiFetch(path, options = {}) {
  const token = getToken();
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data?.errors?.length) message = data.errors.join(', ');
      else if (data?.message) message = data.message;
    } catch {
      // ignore non-JSON error bodies
    }
    const err = new Error(message);
    err.status = res.status;
    throw err;
  }

  if (res.status === 204) return null;
  return res.json();
}

export const publicApi = {
  getProfile: () => apiFetch('/api/profile'),
  getSkills: (format) => apiFetch(`/api/skills${format ? `?format=${format}` : ''}`),
  getProjects: () => apiFetch('/api/projects'),
  getProjectBySlug: (slug) => apiFetch(`/api/projects/${encodeURIComponent(slug)}`),
  getExperience: () => apiFetch('/api/experience'),
};

export const authApi = {
  login: (credentials) =>
    apiFetch('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify(credentials),
    }),
  me: () => apiFetch('/api/auth/me'),
};

export const adminApi = {
  updateProfile: (payload) =>
    apiFetch('/api/admin/profile', {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  createSkillGroup: (payload) =>
    apiFetch('/api/admin/skills', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateSkillGroup: (id, payload) =>
    apiFetch(`/api/admin/skills/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteSkillGroup: (id) =>
    apiFetch(`/api/admin/skills/${id}`, {
      method: 'DELETE',
    }),
  createExperience: (payload) =>
    apiFetch('/api/admin/experience', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateExperience: (id, payload) =>
    apiFetch(`/api/admin/experience/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteExperience: (id) =>
    apiFetch(`/api/admin/experience/${id}`, {
      method: 'DELETE',
    }),
  createProject: (payload) =>
    apiFetch('/api/admin/projects', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateProject: (id, payload) =>
    apiFetch(`/api/admin/projects/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  deleteProject: (id) =>
    apiFetch(`/api/admin/projects/${id}`, {
      method: 'DELETE',
    }),
};
