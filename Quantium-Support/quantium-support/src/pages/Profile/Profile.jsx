import React from 'react'
import './Profile.css'
import Modal from '../../components/ui/Modal'
import { notify } from '../../services/notify'
import { AuthAPI } from '../../services/auth'
import { UsuariosAPI, RolesAPI } from '../../services/api'

export default function Profile() {
  const [user, setUser] = React.useState(null)
  const [loading, setLoading] = React.useState(true)
  const [openEdit, setOpenEdit] = React.useState(false)
  const [showPwd, setShowPwd] = React.useState(false)
  const [showPwd2, setShowPwd2] = React.useState(false)
  const [roles, setRoles] = React.useState([])
  const rolesMap = React.useMemo(() => {
    const m = new Map()
    roles.forEach(r => m.set(String(r.id), r.nombre || r.name || String(r.id)))
    return m
  }, [roles])

  const emptyForm = { nombre: '', apellidos: '', cedula: '', telefono: '', email: '', tipo: 'individual', direccion: '', ciudad: '', provincia: '', codigoPostal: '', estado: 'activo', departamento: '', fechaIngreso: '', idEmpleado: '', password: '', password2: '' }
  const [form, setForm] = React.useState(emptyForm)
  const updateField = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }))

  const hydrateForm = (u) => {
    setForm({
      nombre: u.nombre || '',
      apellidos: u.apellidos || '',
      cedula: u.cedula || '',
      telefono: u.telefono || '',
      email: u.email || '',
      tipo: u.tipo || 'individual',
      direccion: u.direccion || '',
      ciudad: u.ciudad || '',
      provincia: u.provincia || '',
      codigoPostal: u.codigoPostal ?? u.codigo_postal ?? '',
      estado: u.estado || 'activo',
      departamento: u.departamento || '',
      fechaIngreso: u.fechaIngreso ?? u.fecha_ingreso ?? '',
      idEmpleado: u.idEmpleado ?? u.id_empleado ?? '',
      password: '',
      password2: '',
    })
  }

  React.useEffect(() => {
    const run = async () => {
      try {
        const id = AuthAPI.getUserId()
        if (!id) throw new Error('No se encontró el id de usuario en la sesión')
        const data = await UsuariosAPI.get(id)
        const u = data?.data || data
        setUser(u)
        hydrateForm(u)
      } catch (err) {
        notify.error(err?.message || 'No se pudo cargar el perfil')
      } finally {
        setLoading(false)
      }
    }
    run()
  }, [])

  React.useEffect(() => {
    const loadRoles = async () => {
      try {
        const data = await RolesAPI.list()
        let arr = []
        if (Array.isArray(data)) arr = data
        else if (Array.isArray(data?.data)) arr = data.data
        else if (Array.isArray(data?.roles)) arr = data.roles
        else if (Array.isArray(data?.items)) arr = data.items
        else if (Array.isArray(data?.result)) arr = data.result
        setRoles(arr)
      } catch (err) {
        // silencioso en perfil
      }
    }
    loadRoles()
  }, [])

  const onOpenEdit = () => {
    if (user) hydrateForm(user)
    setOpenEdit(true)
  }

  const onSave = async (e) => {
    e?.preventDefault()
    try {
      if (form.password || form.password2) {
        if (form.password !== form.password2) {
          notify.error('Las contraseñas no coinciden'); return
        }
        if (form.password.length < 8) {
          notify.error('La contraseña debe tener al menos 8 caracteres'); return
        }
      }
      const id = AuthAPI.getUserId()
      const payload = {
        nombre: form.nombre,
        apellidos: form.apellidos,
        cedula: form.cedula,
        telefono: form.telefono,
        email: form.email,
        tipo: form.tipo,
        direccion: form.direccion,
        ciudad: form.ciudad,
        provincia: form.provincia,
        codigo_postal: form.codigoPostal,
        estado: form.estado,
        departamento: form.departamento,
        fecha_ingreso: form.fechaIngreso,
        id_empleado: form.idEmpleado,
      }
      if (form.password) payload.password = form.password
      const updated = await UsuariosAPI.update(id, payload)
      const u = updated?.data || updated
      setUser(u)
      AuthAPI.setUser?.(u)
      setOpenEdit(false)
      notify.success('Perfil actualizado')
    } catch (err) {
      notify.error(err?.message || 'No se pudo actualizar el perfil')
    }
  }

  if (loading) return null

  return (
    <div className="content-view active">
      <div className="profile-page">
        <div className="profile-header">
          <div className="profile-title"><i className="fas fa-user-circle"/> <h2>Mi perfil</h2></div>
          <div className="toolbar">
            <button className="btn btn-primary" onClick={onOpenEdit}><i className="fas fa-edit"/> Actualizar</button>
          </div>
        </div>

        <div className="profile-card">
          <div className="avatar">
            <img src="https://via.placeholder.com/96" alt="avatar"/>
          </div>
          <div className="info-grid">
            <div className="info-item"><span className="label">Nombre</span><div className="value">{user?.nombre} {user?.apellidos}</div></div>
            <div className="info-item"><span className="label">Email</span><div className="value">{user?.email}</div></div>
            <div className="info-item"><span className="label">Teléfono</span><div className="value">{user?.telefono || '-'}</div></div>
            <div className="info-item"><span className="label">Cédula</span><div className="value">{user?.cedula || '-'}</div></div>
            <div className="info-item"><span className="label">Tipo</span><div className="value">{user?.tipo || '-'}</div></div>
            <div className="info-item"><span className="label">Rol</span><div className="value"><span className="badge role">{user?.rol?.nombre || rolesMap.get(String(user?.rol_id ?? user?.role_id ?? user?.rolId ?? user?.roleId)) || user?.rol_id || '-'}</span></div></div>
            <div className="info-item full-width"><span className="label">Dirección</span><div className="value">{user?.direccion || '-'}</div></div>
            <div className="info-item"><span className="label">Ciudad</span><div className="value">{user?.ciudad || '-'}</div></div>
            <div className="info-item"><span className="label">Provincia</span><div className="value">{user?.provincia || '-'}</div></div>
            <div className="info-item"><span className="label">Código Postal</span><div className="value">{user?.codigo_postal || user?.codigoPostal || '-'}</div></div>
            <div className="info-item"><span className="label">Departamento</span><div className="value">{user?.departamento || '-'}</div></div>
            <div className="info-item"><span className="label">Fecha ingreso</span><div className="value">{user?.fecha_ingreso || user?.fechaIngreso || '-'}</div></div>
            <div className="info-item"><span className="label">ID Empleado</span><div className="value">{user?.id_empleado || user?.idEmpleado || '-'}</div></div>
          </div>
        </div>
      </div>

      <Modal open={openEdit} title="Actualizar perfil" onClose={() => setOpenEdit(false)} footer={(
        <>
          <button className="btn btn-secondary" onClick={() => setOpenEdit(false)}>Cancelar</button>
          <button className="btn btn-primary" onClick={() => document.getElementById('profileEditForm').requestSubmit()}>Guardar</button>
        </>
      )}>
        <form id="profileEditForm" onSubmit={onSave} className="form-grid">
          <div className="form-group"><span className="label">Nombre</span><input className="input" value={form.nombre} onChange={updateField('nombre')} required /></div>
          <div className="form-group"><span className="label">Apellidos</span><input className="input" value={form.apellidos} onChange={updateField('apellidos')} /></div>
          <div className="form-group"><span className="label">Cédula</span><input className="input" value={form.cedula} onChange={updateField('cedula')} required /></div>
          <div className="form-group"><span className="label">Teléfono</span><input className="input" value={form.telefono} onChange={updateField('telefono')} /></div>
          <div className="form-group"><span className="label">Email</span><input className="input" type="email" value={form.email} onChange={updateField('email')} required /></div>
          <div className="form-group"><span className="label">Tipo</span><select className="select" value={form.tipo} onChange={updateField('tipo')}><option value="individual">Individual</option><option value="empresa">Empresa</option></select></div>
          <div className="form-group full-width"><span className="label">Dirección</span><textarea className="textarea" rows={3} value={form.direccion} onChange={updateField('direccion')} /></div>
          <div className="form-group"><span className="label">Ciudad</span><input className="input" value={form.ciudad} onChange={updateField('ciudad')} /></div>
          <div className="form-group"><span className="label">Provincia</span><input className="input" value={form.provincia} onChange={updateField('provincia')} /></div>
          <div className="form-group"><span className="label">Código Postal</span><input className="input" value={form.codigoPostal} onChange={updateField('codigoPostal')} /></div>
          <div className="form-group"><span className="label">Estado</span><select className="select" value={form.estado} onChange={updateField('estado')}><option value="activo">Activo</option><option value="inactivo">Inactivo</option></select></div>
          <div className="form-group"><span className="label">Departamento</span><input className="input" value={form.departamento} onChange={updateField('departamento')} /></div>
          <div className="form-group"><span className="label">Fecha ingreso</span><input className="input" type="date" value={form.fechaIngreso} onChange={updateField('fechaIngreso')} /></div>
          <div className="form-group"><span className="label">ID Empleado</span><input className="input" value={form.idEmpleado} onChange={updateField('idEmpleado')} /></div>
          <div className="form-group"><span className="label">Nueva contraseña</span>
            <div style={{display:'flex', gap:8, alignItems:'center'}}>
              <input className="input" type={showPwd ? 'text' : 'password'} value={form.password} onChange={updateField('password')} placeholder="Dejar en blanco para no cambiar" />
              <button type="button" className="btn btn-secondary" title={showPwd? 'Ocultar':'Mostrar'} onClick={()=>setShowPwd(s=>!s)}><i className={`fas ${showPwd?'fa-eye-slash':'fa-eye'}`}/></button>
            </div>
          </div>
          <div className="form-group"><span className="label">Repetir contraseña</span>
            <div style={{display:'flex', gap:8, alignItems:'center'}}>
              <input className="input" type={showPwd2 ? 'text' : 'password'} value={form.password2} onChange={updateField('password2')} placeholder="Repite la contraseña" />
              <button type="button" className="btn btn-secondary" title={showPwd2? 'Ocultar':'Mostrar'} onClick={()=>setShowPwd2(s=>!s)}><i className={`fas ${showPwd2?'fa-eye-slash':'fa-eye'}`}/></button>
            </div>
          </div>
        </form>
      </Modal>
    </div>
  )
}
