import { AuthAPI } from './auth'
const BASE_URL = '/api'

/**
 * Simple wrapper around fetch with JSON handling and basic errors.
 * Use domain helpers below (UsuariosAPI, etc.).
 * @param {string} path - API path starting with '/'
 * @param {RequestInit & { params?: Record<string,string|number|boolean> }} [options]
 */
export async function api(path, options = {}) {
  const { params, headers, ...rest } = options
  const url = new URL(BASE_URL + path, window.location.origin)
  if (params) {
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, String(v)))
  }
  const res = await authFetch(url.toString(), { headers, ...rest })
  return parseResponse(res)
}

async function authFetch(url, options, retry = true) {
  const headers = new Headers({ 'Content-Type': 'application/json', ...(options.headers || {}) })
  const token = AuthAPI.getAccessToken()
  if (token) headers.set('Authorization', `Bearer ${token}`)
  const res = await fetch(url, { ...options, headers })
  if (res.status === 401 && retry && AuthAPI.getRefreshToken()) {
    try {
      await AuthAPI.refresh()
      return authFetch(url, options, false)
    } catch {
      await AuthAPI.logout()
    }
  }
  return res
}

async function parseResponse(res) {
  if (!res.ok) {
    const text = await res.text().catch(() => '')
    const err = new Error(`API ${res.status}: ${text || res.statusText}`)
    err.status = res.status
    throw err
  }
  const ct = res.headers.get('content-type') || ''
  if (ct.includes('application/json')) return res.json()
  return res.text()
}

// Domain helpers (add more like ProductosAPI, IncidenciasAPI, etc.)
export const UsuariosAPI = {
  list: (params) => api('/usuarios', { params }),
  get: (id) => api(`/usuarios/${id}`),
  create: (data) => api('/usuarios', { method: 'POST', body: JSON.stringify(data) }),
  update: (id, data) => api(`/usuarios/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
  remove: (id) => api(`/usuarios/${id}`, { method: 'DELETE' }),
}

export const RolesAPI = {
  list: (params) => api('/roles', { params }),
}
