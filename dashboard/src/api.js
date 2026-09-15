const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'
const TOKEN_KEY = 'pls_dashboard_token'

export const getToken = () => localStorage.getItem(TOKEN_KEY)
export const setToken = (token) => localStorage.setItem(TOKEN_KEY, token)
export const clearToken = () => localStorage.removeItem(TOKEN_KEY)

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(getToken() ? { Authorization: `Token ${getToken()}` } : {}),
      ...(options.headers || {}),
    },
  })
  if (res.status === 401) {
    clearToken()
    window.location.hash = '#/login'
    throw new Error('Session expirée, reconnectez-vous.')
  }
  if (!res.ok) {
    const data = await res.json().catch(() => null)
    const msg = data ? Object.entries(data).map(([k, v]) => `${k} : ${[].concat(v).join(' ')}`).join(' — ') : `Erreur ${res.status}`
    throw new Error(msg || `Erreur ${res.status}`)
  }
  if (res.status === 204) return null
  return res.json()
}

const unwrap = (p) => p.then((r) => (r && r.results ? r.results : r))

export const api = {
  login: (username, password) => request('/auth/login/', { method: 'POST', body: JSON.stringify({ username, password }) }),
  me: () => request('/auth/me/'),

  listArticles: () => unwrap(request('/articles/?page_size=200')),
  getArticle: (slug) => request(`/articles/${slug}/`),
  createArticle: (data) => request('/articles/', { method: 'POST', body: JSON.stringify(data) }),
  updateArticle: (slug, data) => request(`/articles/${slug}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteArticle: (slug) => request(`/articles/${slug}/`, { method: 'DELETE' }),

  listJobs: () => unwrap(request('/jobs/?page_size=200')),
  getJob: (id) => request(`/jobs/${id}/`),
  createJob: (data) => request('/jobs/', { method: 'POST', body: JSON.stringify(data) }),
  updateJob: (id, data) => request(`/jobs/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteJob: (id) => request(`/jobs/${id}/`, { method: 'DELETE' }),

  listSubmissions: () => unwrap(request('/submissions/?page_size=200')),
  updateSubmission: (id, data) => request(`/submissions/${id}/`, { method: 'PATCH', body: JSON.stringify(data) }),
  deleteSubmission: (id) => request(`/submissions/${id}/`, { method: 'DELETE' }),
}
