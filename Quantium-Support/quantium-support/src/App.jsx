import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard/index.js'
import Users from './pages/Users'
import Profile from './pages/Profile'
import Login from './pages/Login/index.js'
import { AuthAPI } from './services/auth'
import { notify } from './services/notify'


export default function App() {
  const [isAuthed, setIsAuthed] = React.useState(() => Boolean(AuthAPI.getAccessToken()))
  const [checkingSession, setCheckingSession] = React.useState(true)

  // Verificar sesión al montar: si hay tokens, intentar refrescar; si falla, limpiar y mostrar Login
  React.useEffect(() => {
    const hasAccess = AuthAPI.getAccessToken()
    const hasRefresh = AuthAPI.getRefreshToken?.() // compat: función nueva
    if (hasAccess && hasRefresh) {
      AuthAPI.refresh()
        .then(() => setIsAuthed(true))
        .catch(() => {
          AuthAPI.clearSession?.()
          setIsAuthed(false)
        })
        .finally(() => setCheckingSession(false))
    } else {
      setCheckingSession(false)
    }
  }, [])

  const onLogout = async () => {
    await AuthAPI.logout()
    setIsAuthed(false)
    notify.success('Sesión cerrada')
  }

  if (checkingSession) return null
  if (!isAuthed) {
    return <Login onLoggedIn={() => setIsAuthed(true)} />
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout onLogout={onLogout} />}> 
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Navigate to="/" replace />} />
          <Route path="/users" element={<Users />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
