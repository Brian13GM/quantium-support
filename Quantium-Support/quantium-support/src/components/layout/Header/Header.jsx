import React from 'react'
import { useNavigate } from 'react-router-dom'
import './Header.css'

export default function Header({ onToggleTheme, onToggleSidebar, onOpenProfile, onLogout }) {
  const navigate = useNavigate()
  const handleOpenProfile = () => {
    if (onOpenProfile) return onOpenProfile()
    navigate('/profile')
  }
  return (
    <header className="header">
      <h2 id="pageTitle">Panel de Control</h2>
      <div className="header-actions">
        <button className="settings-btn" id="settingsBtn" onClick={onToggleTheme}>
          <i className="fas fa-moon" />
        </button>
        <button className="settings-btn" id="toggleSidebar" onClick={onToggleSidebar}>
          <i className="fas fa-exchange-alt" />
        </button>
        <button className="profile-btn" id="profileBtn" onClick={handleOpenProfile}>
          <img src="https://via.placeholder.com/40" alt="Profile" className="profile-img" />
        </button>
        <button className="settings-btn" title="Salir" onClick={onLogout}>
          <i className="fas fa-sign-out-alt" />
        </button>
      </div>
    </header>
  )
}
