import React from 'react'
import { AuthAPI } from '../../services/auth'
import { notify } from '../../services/notify'
import './Login.css'

export default function Login({ onLoggedIn }) {
  const [email, setEmail] = React.useState('')
  const [password, setPassword] = React.useState('')
  const [loading, setLoading] = React.useState(false)
  // Eliminado mensaje inline: usaremos exclusivamente toasts
  const [showReset, setShowReset] = React.useState(false)
  const [resetEmail, setResetEmail] = React.useState('')
  const [resetLoading, setResetLoading] = React.useState(false)
  const [resetMessage, setResetMessage] = React.useState('')
  const [resetError, setResetError] = React.useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    // Mensaje inline removido
    try {
      const t = notify.loading('Ingresando…')
      await AuthAPI.login({ email, password })
      notify.success('¡Bienvenido!', { id: t })
      onLoggedIn?.()
    } catch (err) {
      // Transformar errores de red a un mensaje amigable
      const raw = err?.message || ''
      const message = raw.toLowerCase().includes('failed')
        ? 'No se pudo conectar con el servidor. Intenta más tarde.'
        : raw
      notify.error(message)
    } finally {
      setLoading(false)
    }
  }

  const onOpenReset = () => {
    setShowReset(true)
    setResetMessage('')
    setResetError('')
    setResetEmail(email || '')
  }

  const onCloseReset = () => {
    setShowReset(false)
  }

  const handleReset = async (e) => {
    e.preventDefault()
    setResetLoading(true)
    setResetMessage('')
    setResetError('')
    try {
      const res = await AuthAPI.requestPasswordReset(resetEmail)
      const msg = res?.message || 'Si el correo existe, te enviamos instrucciones.'
      setResetMessage(msg)
      notify.success('Revisa tu correo')
    } catch (err) {
      const msg = err?.message || 'No se pudo solicitar el restablecimiento'
      setResetError(msg)
    } finally {
      setResetLoading(false)
    }
  }

  return (
    <div className="login-root">
    <div className="login-page">
      <div className="login-card">
        <div className="login-header">
          <h1>Quantium</h1>
          <p>Soporte Técnico</p>
        </div>
        <form className="login-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Correo electrónico</label>
            <input type="email" value={email} onChange={(e)=>setEmail(e.target.value)} required placeholder="usuario@empresa.com" />
          </div>
          <div className="form-group">
            <label>Contraseña</label>
            <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} required placeholder="••••••••" />
          </div>
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? 'Ingresando…' : 'Ingresar'}
          </button>
          <div className="login-actions">
            <button type="button" className="link-button" onClick={onOpenReset}>
              ¿Olvidó su contraseña?
            </button>
          </div>
        </form>
      </div>
    </div>
    {showReset && (
      <div className="modal-overlay" role="dialog" aria-modal="true">
        <div className="modal">
          <div className="modal-header">
            <h3>Restablecer contraseña</h3>
            <button className="btn btn-secondary" onClick={onCloseReset}>Cerrar</button>
          </div>
          <form onSubmit={handleReset}>
            <div className="modal-body">
              <label>Correo electrónico</label>
              <input type="email" value={resetEmail} onChange={(e)=>setResetEmail(e.target.value)} required placeholder="usuario@empresa.com" />
              {resetMessage && <div className="form-success">{resetMessage}</div>}
              {resetError && <div className="form-error">{resetError}</div>}
              <span className="form-hint">Te enviaremos un enlace para restablecer tu contraseña.</span>
            </div>
            <div className="modal-footer">
              <button type="button" className="btn btn-secondary" onClick={onCloseReset} disabled={resetLoading}>Cancelar</button>
              <button type="submit" className="btn btn-primary" disabled={resetLoading}>
                {resetLoading ? 'Enviando…' : 'Enviar'}
              </button>
            </div>
          </form>
        </div>
      </div>
    )}
    </div>
  )
}
