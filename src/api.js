const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api'

async function request(path, options = {}) {
  const res = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { 'Content-Type': 'application/json', ...(options.headers || {}) },
  })
  if (!res.ok) {
    const data = await res.json().catch(() => null)
    throw new Error((data && data.detail) || `Erreur ${res.status}`)
  }
  return res.status === 204 ? null : res.json()
}

export const api = {
  listArticles: () => request('/articles/?page_size=200').then((r) => r.results),
  getArticle: (slug) => request(`/articles/${slug}/`),
  listJobs: () => request('/jobs/?page_size=200').then((r) => r.results),
  submit: (payload) => request('/submissions/', { method: 'POST', body: JSON.stringify(payload) }),
}
