import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../Sidebar'
import Header from '../Header'
import './Layout.css'

export default function Layout({ onOpenModal, onLogout }) {
  const [theme, setTheme] = React.useState(() => localStorage.getItem('theme') || 'light')
  const [sidebarCollapsed, setSidebarCollapsed] = React.useState(false)

  React.useEffect(() => {
    document.body.setAttribute('data-theme', theme)
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className="container">
      <Sidebar onOpenModal={onOpenModal} />
      <button className="mobile-menu-toggle" id="mobileMenuToggle">
        <i className="fas fa-bars"></i>
      </button>
      <div className={`main-content${sidebarCollapsed ? ' sidebar-collapsed' : ''}`} id="mainContent">
        <Header
          onToggleTheme={() => setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))}
          onToggleSidebar={() => setSidebarCollapsed(prev => !prev)}
          onLogout={onLogout}
        />
        <Outlet />
      </div>
    </div>
  )
}
