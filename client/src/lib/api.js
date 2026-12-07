const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

export async function apiFetch(path, options = {}) {
  const res = await fetch(`${API_BASE}${path}`, {
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  if (!res.ok) {
    let message = `Request failed (${res.status})`;
    try {
      const data = await res.json();
      if (data?.message) message = data.message;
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
  getSkills: () => apiFetch('/api/skills'),
  getProjects: () => apiFetch('/api/projects'),
  getProjectBySlug: (slug) => apiFetch(`/api/projects/${encodeURIComponent(slug)}`),
  getExperience: () => apiFetch('/api/experience'),
};
