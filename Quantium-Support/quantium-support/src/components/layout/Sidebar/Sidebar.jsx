import React from 'react'
import { NavLink } from 'react-router-dom'
import './Sidebar.css'

export default function Sidebar({ onOpenModal }) {
  return (
    <aside className="sidebar" id="sidebar">
      <div className="logo">
        <h1>Quantium</h1>
        <p>Soporte Técnico</p>
      </div>
      <nav className="menu">
        <NavLink className={({isActive})=>`menu-item ${isActive ? 'active':''}`} to="/"><i className="fas fa-home"/> Dashboard</NavLink>
        <NavLink className={({isActive})=>`menu-item ${isActive ? 'active':''}`} to="/profile"><i className="fas fa-user-circle"/> Mi perfil</NavLink>
  <NavLink className={({isActive})=>`menu-item ${isActive ? 'active':''}`} to="/users"><i className="fas fa-users"/> Usuarios</NavLink>
        <div className="menu-item separator">**INCIDENCIAS**</div>
        <button className="menu-item" onClick={() => onOpenModal?.('incidentsModal')}><i className="fas fa-headset"/> Incidencias</button>
        <button className="menu-item" onClick={() => onOpenModal?.('statusModal')}><i className="fas fa-tasks"/> Estado</button>
        <div className="menu-item separator">**GARANTIAS**</div>
        <button className="menu-item" onClick={() => onOpenModal?.('warrantiesModal')}><i className="fas fa-shield-alt"/> Garantías</button>
        <div className="menu-item separator">**REPORTES**</div>
        <button className="menu-item" onClick={() => onOpenModal?.('reportsModal')}><i className="fas fa-chart-line"/> Reportes</button>
        <div className="menu-item separator">**CONFIGURACIÓN**</div>
        <button className="menu-item" onClick={() => onOpenModal?.('rolesModal')}><i className="fas fa-user-tag"/> Roles</button>
        <button className="menu-item" onClick={() => onOpenModal?.('materialsModal')}><i className="fas fa-tools"/> Materiales</button>
        <button className="menu-item" onClick={() => onOpenModal?.('auditModal')}><i className="fas fa-history"/> Auditoría</button>
        <button className="menu-item" onClick={() => onOpenModal?.('surveyModal')}><i className="fas fa-poll"/> Encuesta</button>
      </nav>
    </aside>
  )
}
