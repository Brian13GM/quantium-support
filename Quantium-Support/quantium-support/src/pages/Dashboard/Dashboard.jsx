import React from 'react'
import StatCard from '../../components/ui/StatCard'
import './Dashboard.css'
import { UsuariosAPI, RolesAPI } from '../../services/api'

function Calendar() {
  return (
    <div className="calendar-container">
      <div className="calendar-header">
        <h3>Calendario</h3>
        <div className="calendar-nav">
          <button><i className="fas fa-chevron-left"></i></button>
          <button>Hoy</button>
          <button><i className="fas fa-chevron-right"></i></button>
        </div>
      </div>
      <div className="calendar-grid" style={{minHeight: 200}}>
        {/* TODO: Port legacy calendar render */}
      </div>
    </div>
  )
}

function RecentActivities() {
  return (
    <div className="activities-container">
      <div className="activities-header">
        <h3>Actividades Recientes</h3>
        <button className="btn btn-info btn-sm"><i className="fas fa-list"></i> Ver Todo</button>
      </div>
      <div className="activities-list" id="activitiesList">
        {/* TODO: Fill from API */}
      </div>
    </div>
  )
}

export default function Dashboard({ onOpenModal }) {
  const [usersClientCount, setUsersClientCount] = React.useState(0)

  React.useEffect(() => {
    let mounted = true
    const load = async () => {
      try {
        // Cargar roles y obtener id de 'cliente'
        const rolesRes = await RolesAPI.list()
        let roles = []
        if (Array.isArray(rolesRes)) roles = rolesRes
        else if (Array.isArray(rolesRes?.data)) roles = rolesRes.data
        else if (Array.isArray(rolesRes?.roles)) roles = rolesRes.roles
        else if (Array.isArray(rolesRes?.items)) roles = rolesRes.items
        else if (Array.isArray(rolesRes?.result)) roles = rolesRes.result
        const clienteRole = roles.find(r => (r.nombre || r.name || '').toLowerCase() === 'cliente')

        // Cargar usuarios y contar los que tienen rol cliente
        const usersRes = await UsuariosAPI.list()
        let users = []
        if (Array.isArray(usersRes)) users = usersRes
        else if (Array.isArray(usersRes?.data)) users = usersRes.data
        else if (Array.isArray(usersRes?.items)) users = usersRes.items
        else if (Array.isArray(usersRes?.result)) users = usersRes.result

        const count = users.reduce((acc, u) => {
          const hasRoleObject = u?.rol?.nombre && String(u.rol.nombre).toLowerCase() === 'cliente'
          const roleId = u.rol_id ?? u.role_id ?? u.rolId ?? u.roleId
          const matchesId = clienteRole ? String(roleId) === String(clienteRole.id) : false
          return acc + (hasRoleObject || matchesId ? 1 : 0)
        }, 0)
        if (mounted) setUsersClientCount(count)
      } catch {
        if (mounted) setUsersClientCount(0)
      }
    }
    load()
    return () => { mounted = false }
  }, [])
  return (
    <div id="dashboard-content" className="content-view active">
      <div className="stats-container">
        <StatCard iconClass="fa-users" label="Usuarios (cliente)" value={usersClientCount} colorClass="clients" onClick={() => onOpenModal('usersModal')} />
        <StatCard iconClass="fa-shield-alt" label="Garantías Activas" value={0} colorClass="warranties" onClick={() => onOpenModal('warrantiesModal')} />
        <StatCard iconClass="fa-chart-line" label="Reportes Generados" value={0} colorClass="reports" onClick={() => onOpenModal('reportsModal')} />
        <StatCard iconClass="fa-headset" label="Incidencias Pendientes" value={0} colorClass="incidents" onClick={() => onOpenModal('incidentsModal')} />
      </div>

      <div className="content-grid">
        <Calendar />
        <RecentActivities />
      </div>
    </div>
  )
}
