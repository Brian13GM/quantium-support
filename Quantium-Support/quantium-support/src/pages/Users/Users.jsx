import React from 'react'
import './Users.css'
import { notify } from '../../services/notify'
import { UsuariosAPI, RolesAPI } from '../../services/api'
import Modal from '../../components/ui/Modal'

export default function Users() {
  const [loading, setLoading] = React.useState(false)
  const [list, setList] = React.useState([])
  const [q, setQ] = React.useState('')

  const [viewUser, setViewUser] = React.useState(null)
  const [createOpen, setCreateOpen] = React.useState(false)
  const [editUser, setEditUser] = React.useState(null)
  const [deleteUser, setDeleteUser] = React.useState(null)
  const [roles, setRoles] = React.useState([])

  const emptyForm = { nombre: '', apellidos: '', cedula: '', telefono: '', email: '', tipo: 'individual', rol_id: '', departamento: '', direccion: '', ciudad: '', provincia: '', codigoPostal: '', estado: 'activo', fechaIngreso: '', idEmpleado: '', password: '' }
  const [form, setForm] = React.useState(emptyForm)
  const updateField = (k) => (e) => setForm(prev => ({ ...prev, [k]: e.target.value }))

  const generatePassword = React.useCallback((len = 12) => {
    const charset = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+-=[]{};:,.?'
    const arr = new Uint32Array(len)
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(arr)
    let pwd = ''
    for (let i = 0; i < len; i++) {
      const r = arr[i] || Math.floor(Math.random() * 0xffffffff)
      pwd += charset[r % charset.length]
    }
    return pwd
  }, [])

  const load = async () => {
    setLoading(true)
    try { const data = await UsuariosAPI.list(); setList(Array.isArray(data)?data: (data?.data||[])) } catch (err) { notify.error(err?.message || 'No se pudo cargar usuarios') } finally { setLoading(false) }
  }
  React.useEffect(() => { load() }, [])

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
    } catch (err) { notify.error(err?.message || 'No se pudo cargar roles') }
  }
  React.useEffect(() => { loadRoles() }, [])

  const rolesMap = React.useMemo(() => {
    const m = new Map()
    roles.forEach(r => m.set(String(r.id), r.nombre || r.name || String(r.id)))
    return m
  }, [roles])

  const submitCreate = async (e) => {
    e.preventDefault()
    try {
      const t = notify.loading('Guardando usuario…')
      // Mapear snake_case si backend lo requiere
      const payload = { ...form, codigo_postal: form.codigoPostal, fecha_ingreso: form.fechaIngreso, id_empleado: form.idEmpleado }
      delete payload.codigoPostal; delete payload.fechaIngreso; delete payload.idEmpleado
      await UsuariosAPI.create(payload)
      notify.success('Usuario registrado', { id: t })
      setCreateOpen(false)
      setForm(emptyForm)
      load()
    } catch (err) { notify.error(err?.message || 'No se pudo registrar') }
  }

  const submitEdit = async (e) => {
    e.preventDefault()
    try {
      const t = notify.loading('Guardando cambios…')
      const payload = { ...form, codigo_postal: form.codigoPostal, fecha_ingreso: form.fechaIngreso, id_empleado: form.idEmpleado }
      delete payload.codigoPostal; delete payload.fechaIngreso; delete payload.idEmpleado
      await UsuariosAPI.update(editUser.id, payload)
      notify.success('Usuario actualizado', { id: t })
      setEditUser(null)
      load()
    } catch (err) { notify.error(err?.message || 'No se pudo actualizar') }
  }

  const doDelete = async () => {
    if (!deleteUser) return
    try {
      const t = notify.loading('Eliminando…')
      await UsuariosAPI.remove(deleteUser.id)
      notify.success('Usuario eliminado', { id: t })
      setDeleteUser(null)
      load()
    } catch (err) { notify.error(err?.message || 'No se pudo eliminar') }
  }

  const filtered = React.useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return list
    return list.filter(u => (u.nombre||'').toLowerCase().includes(term) || (u.apellidos||'').toLowerCase().includes(term) || (u.cedula||'').toLowerCase().includes(term) || (u.email||'').toLowerCase().includes(term))
  }, [list, q])

  const toCamel = (u) => ({
    ...u,
    codigoPostal: u.codigoPostal ?? u.codigo_postal,
    fechaIngreso: u.fechaIngreso ?? u.fecha_ingreso,
    idEmpleado: u.idEmpleado ?? u.id_empleado,
  })

  return (
    <div className="content-view active">
      <div className="users-page">
        <div className="users-header">
          <div className="users-title"><i className="fas fa-users"/><h2>Usuarios</h2></div>
          <div className="toolbar">
            <button className="btn btn-primary" onClick={()=>{ setCreateOpen(true); setForm({ ...emptyForm, password: generatePassword() }) }}>
              <i className="fas fa-user-plus"/> Registrar usuario
            </button>
          </div>
        </div>
        <div className="users-content">
          <div className="users-list-header">
            <div className="search-box">
              <i className="fas fa-search"/>
              <input value={q} onChange={(e)=>setQ(e.target.value)} placeholder="Buscar por nombre, apellidos, cédula o email..." />
            </div>
            <button className="btn btn-success" onClick={()=>notify.info('Exportar a Excel próximamente')}> <i className="fas fa-file-excel"/> Exportar a Excel</button>
          </div>
          <table className="users-table">
            <thead>
              <tr>
                <th>Usuario</th>
                <th>Cédula</th>
                <th>Teléfono</th>
                <th>Email</th>
                <th>Tipo</th>
                <th>Rol</th>
                <th>Estado</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((uRaw) => {
                const u = toCamel(uRaw)
                const roleId = u.rol_id ?? u.role_id ?? u.rolId ?? u.roleId
                const roleName = u.rol?.nombre || rolesMap.get(String(roleId)) || roleId || '-'
                return (
                  <tr key={u.id}>
                    <td>{u.nombre} {u.apellidos}</td>
                    <td>{u.cedula}</td>
                    <td>{u.telefono || '-'}</td>
                    <td>{u.email || '-'}</td>
                    <td>{u.tipo}</td>
                    <td>{roleName}</td>
                    <td><span className={`badge ${u.estado}`}>{u.estado}</span></td>
                    <td>
                      <button className="icon-btn" title="Ver" onClick={()=>setViewUser(u)}><i className="fas fa-eye"/></button>
                      <button className="icon-btn" title="Editar" onClick={()=>{ setEditUser(u); setForm({ nombre: u.nombre||'', apellidos: u.apellidos||'', cedula: u.cedula||'', telefono: u.telefono||'', email: u.email||'', tipo: u.tipo||'individual', rol_id: u.rol_id||'', departamento: u.departamento||'', direccion: u.direccion||'', ciudad: u.ciudad||'', provincia: u.provincia||'', codigoPostal: u.codigoPostal||'', estado: u.estado||'activo', fechaIngreso: u.fechaIngreso||'', idEmpleado: u.idEmpleado||'' }) }}><i className="fas fa-edit"/></button>
                      <button className="icon-btn" title="Eliminar" onClick={()=>setDeleteUser(u)}><i className="fas fa-trash"/></button>
                    </td>
                  </tr>
                )
              })}
              {!loading && filtered.length===0 && (
                <tr><td colSpan={8} style={{textAlign:'center', opacity:.7}}>Sin resultados</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Ver */}
      <Modal open={!!viewUser} title="Detalle del usuario" onClose={()=>setViewUser(null)}>
        {viewUser && (
          <div className="form-grid">
            <div className="form-group"><span className="label">Nombre</span><div>{viewUser.nombre} {viewUser.apellidos}</div></div>
            <div className="form-group"><span className="label">Cédula</span><div>{viewUser.cedula}</div></div>
            <div className="form-group"><span className="label">Teléfono</span><div>{viewUser.telefono || '-'}</div></div>
            <div className="form-group"><span className="label">Email</span><div>{viewUser.email || '-'}</div></div>
            <div className="form-group"><span className="label">Tipo</span><div>{viewUser.tipo}</div></div>
            <div className="form-group"><span className="label">Rol</span><div>{viewUser.rol?.nombre || viewUser.rol_id || '-'}</div></div>
            <div className="form-group"><span className="label">Estado</span><div><span className={`badge ${viewUser.estado}`}>{viewUser.estado}</span></div></div>
            <div className="form-group full-width"><span className="label">Dirección</span><div>{viewUser.direccion || '-'}</div></div>
            <div className="form-group"><span className="label">Ciudad</span><div>{viewUser.ciudad || '-'}</div></div>
            <div className="form-group"><span className="label">Provincia</span><div>{viewUser.provincia || '-'}</div></div>
            <div className="form-group"><span className="label">Código Postal</span><div>{viewUser.codigoPostal || viewUser.codigo_postal || '-'}</div></div>
            <div className="form-group"><span className="label">Departamento</span><div>{viewUser.departamento || '-'}</div></div>
            <div className="form-group"><span className="label">Fecha ingreso</span><div>{viewUser.fechaIngreso || viewUser.fecha_ingreso || '-'}</div></div>
            <div className="form-group"><span className="label">ID Empleado</span><div>{viewUser.idEmpleado || viewUser.id_empleado || '-'}</div></div>
          </div>
        )}
      </Modal>

      {/* Crear */}
      <Modal open={createOpen} title="Registrar usuario" onClose={()=>setCreateOpen(false)} footer={(
        <>
          <button className="btn btn-secondary" onClick={()=>setCreateOpen(false)}>Cancelar</button>
          <button className="btn btn-primary" onClick={()=>document.getElementById('createUserForm').requestSubmit()}>Guardar</button>
        </>
      )}>
        <form id="createUserForm" onSubmit={submitCreate} className="form-grid">
          <div className="form-group"><span className="label">Nombre</span><input className="input" value={form.nombre} onChange={updateField('nombre')} required /></div>
          <div className="form-group"><span className="label">Apellidos</span><input className="input" value={form.apellidos} onChange={updateField('apellidos')} /></div>
          <div className="form-group"><span className="label">Cédula</span><input className="input" value={form.cedula} onChange={updateField('cedula')} required /></div>
          <div className="form-group"><span className="label">Teléfono</span><input className="input" value={form.telefono} onChange={updateField('telefono')} /></div>
          <div className="form-group"><span className="label">Email</span><input className="input" type="email" value={form.email} onChange={updateField('email')} /></div>
          <div className="form-group"><span className="label">Tipo</span><select className="select" value={form.tipo} onChange={updateField('tipo')}><option value="individual">Individual</option><option value="empresa">Empresa</option></select></div>
          <div className="form-group"><span className="label">Rol</span>
            <select className="select" value={form.rol_id} onChange={updateField('rol_id')} required>
              <option value="">Selecciona un rol…</option>
              {roles.map(r => (<option key={r.id} value={r.id}>{r.nombre}</option>))}
            </select>
          </div>
          <div className="form-group"><span className="label">Departamento</span><input className="input" value={form.departamento} onChange={updateField('departamento')} /></div>
          <div className="form-group full-width"><span className="label">Dirección</span><textarea className="textarea" rows={3} value={form.direccion} onChange={updateField('direccion')} /></div>
          <div className="form-group"><span className="label">Ciudad</span><input className="input" value={form.ciudad} onChange={updateField('ciudad')} /></div>
          <div className="form-group"><span className="label">Provincia</span><input className="input" value={form.provincia} onChange={updateField('provincia')} /></div>
          <div className="form-group"><span className="label">Código Postal</span><input className="input" value={form.codigoPostal} onChange={updateField('codigoPostal')} /></div>
          <div className="form-group"><span className="label">Estado</span><select className="select" value={form.estado} onChange={updateField('estado')}><option value="activo">Activo</option><option value="inactivo">Inactivo</option></select></div>
          <div className="form-group"><span className="label">Fecha ingreso</span><input className="input" type="date" value={form.fechaIngreso} onChange={updateField('fechaIngreso')} /></div>
          <div className="form-group"><span className="label">ID Empleado</span><input className="input" value={form.idEmpleado} onChange={updateField('idEmpleado')} /></div>
          <div className="form-group full-width"><span className="label">Contraseña generada</span>
            <div style={{display:'flex', gap:8}}>
              <input className="input" readOnly value={form.password} title="Contraseña generada automáticamente" />
              <button type="button" className="btn btn-secondary" title="Generar nueva" onClick={()=>setForm(prev=>({...prev, password: generatePassword()}))}>
                <i className="fas fa-redo"/>
              </button>
            </div>
          </div>
        </form>
      </Modal>

      {/* Editar */}
      <Modal open={!!editUser} title="Editar usuario" onClose={()=>setEditUser(null)} footer={(
        <>
          <button className="btn btn-secondary" onClick={()=>setEditUser(null)}>Cancelar</button>
          <button className="btn btn-primary" onClick={()=>document.getElementById('editUserForm').requestSubmit()}>Guardar cambios</button>
        </>
      )}>
        {editUser && (
          <form id="editUserForm" onSubmit={submitEdit} className="form-grid">
            <div className="form-group"><span className="label">Nombre</span><input className="input" value={form.nombre} onChange={updateField('nombre')} required /></div>
            <div className="form-group"><span className="label">Apellidos</span><input className="input" value={form.apellidos} onChange={updateField('apellidos')} /></div>
            <div className="form-group"><span className="label">Cédula</span><input className="input" value={form.cedula} onChange={updateField('cedula')} required /></div>
            <div className="form-group"><span className="label">Teléfono</span><input className="input" value={form.telefono} onChange={updateField('telefono')} /></div>
            <div className="form-group"><span className="label">Email</span><input className="input" type="email" value={form.email} onChange={updateField('email')} /></div>
            <div className="form-group"><span className="label">Tipo</span><select className="select" value={form.tipo} onChange={updateField('tipo')}><option value="individual">Individual</option><option value="empresa">Empresa</option></select></div>
            <div className="form-group"><span className="label">Rol</span>
              <select className="select" value={form.rol_id} onChange={updateField('rol_id')} required>
                <option value="">Selecciona un rol…</option>
                {roles.map(r => (<option key={r.id} value={r.id}>{r.nombre}</option>))}
              </select>
            </div>
            <div className="form-group"><span className="label">Departamento</span><input className="input" value={form.departamento} onChange={updateField('departamento')} /></div>
            <div className="form-group full-width"><span className="label">Dirección</span><textarea className="textarea" rows={3} value={form.direccion} onChange={updateField('direccion')} /></div>
            <div className="form-group"><span className="label">Ciudad</span><input className="input" value={form.ciudad} onChange={updateField('ciudad')} /></div>
            <div className="form-group"><span className="label">Provincia</span><input className="input" value={form.provincia} onChange={updateField('provincia')} /></div>
            <div className="form-group"><span className="label">Código Postal</span><input className="input" value={form.codigoPostal} onChange={updateField('codigoPostal')} /></div>
            <div className="form-group"><span className="label">Estado</span><select className="select" value={form.estado} onChange={updateField('estado')}><option value="activo">Activo</option><option value="inactivo">Inactivo</option></select></div>
            <div className="form-group"><span className="label">Fecha ingreso</span><input className="input" type="date" value={form.fechaIngreso} onChange={updateField('fechaIngreso')} /></div>
            <div className="form-group"><span className="label">ID Empleado</span><input className="input" value={form.idEmpleado} onChange={updateField('idEmpleado')} /></div>
          </form>
        )}
      </Modal>

      {/* Eliminar */}
      <Modal open={!!deleteUser} title="Eliminar usuario" onClose={()=>setDeleteUser(null)} footer={(
        <>
          <button className="btn btn-secondary" onClick={()=>setDeleteUser(null)}>Cancelar</button>
          <button className="btn btn-danger" onClick={doDelete}>Eliminar</button>
        </>
      )}>
        {deleteUser && (
          <p>¿Seguro que deseas eliminar a <strong>{deleteUser.nombre} {deleteUser.apellidos}</strong>? Esta acción no se puede deshacer.</p>
        )}
      </Modal>
    </div>
  )
}
