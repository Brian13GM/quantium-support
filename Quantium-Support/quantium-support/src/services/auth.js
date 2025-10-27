const baseUrl = '/api'

const KEYS = {
  access: 'auth_access_token',
  refresh: 'auth_refresh_token',
  user: 'auth_user',
  userId: 'auth_user_id',
}

function decodeJwt(token) {
  try {
    const [, payload] = token.split('.')
    const padded = payload.replace(/-/g, '+').replace(/_/g, '/')
    const json = atob(padded.padEnd(padded.length + (4 - (padded.length % 4)) % 4, '='))
    return JSON.parse(json)
  } catch {
    return null
  }
}

export const AuthAPI = {
  /**
   * Login contra la API
   * @param {{email:string,password:string}} credentials
   * @returns {Promise<{accessToken:string,refreshToken?:string,user?:any}>}
   */
  async login(credentials) {
    const res = await fetch(`${baseUrl}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    })
    if (!res.ok) {
      // Intentar extraer message del cuerpo JSON
      try {
        const payload = await res.json()
        const msg = payload?.message || payload?.error || payload?.msg
        throw new Error(msg || 'Credenciales inválidas')
      } catch (_) {
        const text = await res.text().catch(() => '')
        // Si text es JSON serializado, intenta parsear
        let msgOnly = text
        try { const j = JSON.parse(text); msgOnly = j?.message || j?.error || text } catch {}
        throw new Error(msgOnly || 'Credenciales inválidas')
      }
    }
    const data = await res.json()
    // Soportar backend que responda "token" en vez de accessToken
    const accessToken = data.accessToken ?? data.token
    const refreshToken = data.refreshToken
    const user = data.user
    let userId = user?.id ?? user?.userId
    if (!userId && accessToken) {
      const payload = decodeJwt(accessToken)
      userId = payload?.sub ?? payload?.id ?? payload?.userId ?? null
    }
    this.saveSession({ accessToken, refreshToken, user, userId })
    return { accessToken, refreshToken, user }
  },
  /**
   * Cerrar sesión informando al backend para invalidar el refreshToken
   */
  async logout() {
    try {
      const refreshToken = this.getRefreshToken()
      if (refreshToken) {
        await fetch(`${baseUrl}/auth/logout`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ refreshToken }),
        }).catch(() => {})
      }
    } finally {
      this.clearSession()
    }
  },
  /** Guardar sesión localmente */
  saveSession({ accessToken, refreshToken, user, userId }) {
    if (accessToken) localStorage.setItem(KEYS.access, accessToken)
    if (refreshToken) localStorage.setItem(KEYS.refresh, refreshToken)
    if (user) localStorage.setItem(KEYS.user, JSON.stringify(user))
    if (userId != null) localStorage.setItem(KEYS.userId, String(userId))
  },
  clearSession() {
    localStorage.removeItem(KEYS.access)
    localStorage.removeItem(KEYS.refresh)
    localStorage.removeItem(KEYS.user)
    localStorage.removeItem(KEYS.userId)
  },
  getAccessToken() {
    return localStorage.getItem(KEYS.access)
  },
  getRefreshToken() {
    return localStorage.getItem(KEYS.refresh)
  },
  getUser() {
    const raw = localStorage.getItem(KEYS.user)
    return raw ? JSON.parse(raw) : null
  },
  setUser(user) {
    if (user) {
      localStorage.setItem(KEYS.user, JSON.stringify(user))
      const userId = user?.id ?? user?.userId
      if (userId != null) localStorage.setItem(KEYS.userId, String(userId))
    }
  },
  getUserId() {
    const stored = localStorage.getItem(KEYS.userId)
    if (stored) return Number.isNaN(Number(stored)) ? stored : Number(stored)
    const user = this.getUser()
    if (user?.id || user?.userId) return user.id ?? user.userId
    const at = this.getAccessToken()
    if (at) {
      const payload = decodeJwt(at)
      const id = payload?.sub ?? payload?.id ?? payload?.userId ?? null
      if (id != null) localStorage.setItem(KEYS.userId, String(id))
      return id
    }
    return null
  },
  isAuthenticated() {
    return Boolean(this.getAccessToken())
  },
  /**
   * Solicitar nuevo accessToken usando refreshToken
   */
  async refresh() {
    const refreshToken = this.getRefreshToken()
    if (!refreshToken) throw new Error('No hay refresh token')
    const res = await fetch(`${baseUrl}/auth/refresh`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refreshToken }),
    })
    if (!res.ok) {
      throw new Error('No se pudo refrescar la sesión')
    }
    const data = await res.json()
    const accessToken = data.accessToken ?? data.token
    let userId = null
    if (accessToken) {
      const payload = decodeJwt(accessToken)
      userId = payload?.sub ?? payload?.id ?? payload?.userId ?? null
    }
    this.saveSession({ accessToken, userId })
    return accessToken
  },
  /**
   * Flujo de recuperación de contraseña: solicitar token
   */
  async requestPasswordReset(email) {
    const res = await fetch(`${baseUrl}/auth/request-password-reset`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })
    if (!res.ok) {
      try {
        const payload = await res.json()
        const msg = payload?.message || payload?.error
        throw new Error(msg || 'No se pudo solicitar el restablecimiento')
      } catch {
        const text = await res.text().catch(() => '')
        let msgOnly = text
        try { const j = JSON.parse(text); msgOnly = j?.message || j?.error || text } catch {}
        throw new Error(msgOnly || 'No se pudo solicitar el restablecimiento')
      }
    }
    return res.json()
  },
  /**
   * Restablecer contraseña con token
   */
  async resetPassword(token, newPassword) {
    const res = await fetch(`${baseUrl}/auth/reset-password`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ token, newPassword }),
    })
    if (!res.ok) {
      try {
        const payload = await res.json()
        const msg = payload?.message || payload?.error
        throw new Error(msg || 'No se pudo restablecer la contraseña')
      } catch {
        const text = await res.text().catch(() => '')
        let msgOnly = text
        try { const j = JSON.parse(text); msgOnly = j?.message || j?.error || text } catch {}
        throw new Error(msgOnly || 'No se pudo restablecer la contraseña')
      }
    }
    return res.json().catch(() => ({}))
  },
}
