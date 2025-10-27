document.addEventListener('DOMContentLoaded', function() {
    // --- 1. DATA DE EJEMPLO (SIMULACIÓN DE BASE DE DATOS) ---

    let clients = [
        { id: 1, name: 'TecnoGlobal S.A.', identifier: '3-101-55555', type: 'corporativo', contact: 'María López', email: 'mlopez@tecnoglobal.com', phone: '2222-3333', address: 'San José, Montes de Oca', status: 'active' },
        { id: 2, name: 'Juan Pérez García', identifier: '1-1234-5678', type: 'individual', contact: 'Juan Pérez', email: 'juan.perez@mail.com', phone: '8888-1111', address: 'Heredia, Central', status: 'active' },
        { id: 3, name: 'Gobierno de Costa Rica', identifier: '4-000-00000', type: 'gobierno', contact: 'Oficina de Compras', email: 'compras@gob.cr', phone: '2500-0000', address: 'San José, La Uruca', status: 'inactive' },
    ];

    let incidents = [
        { id: 'INC-005', title: 'Error de Conexión en Sucursal 3', type: 'red', client: 'TecnoGlobal S.A.', technician: 'Javier Flores', priority: 'urgente', status: 'pendiente', date: new Date(2025, 9, 21), description: 'Fallo de acceso a servidor desde la sucursal del este.' },
        { id: 'INC-004', title: 'Actualización de Software Contable', type: 'software', client: 'Juan Pérez García', technician: 'María Rojas', priority: 'alta', status: 'revision', date: new Date(2025, 9, 18), description: 'El software pide licencia y no inicia.' },
        { id: 'INC-003', title: 'Falla de disco duro en PC #12', type: 'hardware', client: 'TecnoGlobal S.A.', technician: 'Carlos Soto', priority: 'media', status: 'resuelto', date: new Date(2025, 9, 15), description: 'Se instaló nuevo SSD y se restauró backup.' },
        { id: 'INC-002', title: 'Consulta sobre configuración VPN', type: 'consulta', client: 'Gobierno de Costa Rica', technician: 'Javier Flores', priority: 'baja', status: 'pendiente', date: new Date(2025, 10, 5), description: 'Solicitan información sobre costos de implementación.' },
        { id: 'INC-001', title: 'Problema de impresión en red', type: 'hardware', client: 'Juan Pérez García', technician: 'María Rojas', priority: 'media', status: 'pendiente', date: new Date(2025, 10, 25), description: 'La impresora no toma las órdenes de los usuarios.' },
    ];

    let warranties = [
        { id: 'WAR-003', title: 'Servidor Dell PowerEdge R640', client: 'TecnoGlobal S.A.', type: 'hardware', startDate: new Date(2024, 5, 1), endDate: new Date(2025, 11, 31), status: 'active' },
        { id: 'WAR-002', title: 'Licencia MS Office 365', client: 'Juan Pérez García', type: 'software', startDate: new Date(2023, 1, 15), endDate: new Date(2024, 1, 15), status: 'expired' },
        { id: 'WAR-001', title: 'Servicio de Soporte Anual', client: 'Gobierno de Costa Rica', type: 'servicio', startDate: new Date(2025, 0, 1), endDate: new Date(2025, 11, 31), status: 'active' },
    ];

    let reports = [
        { id: 'REP-003', title: 'Histórico de Incidencias Q3 2025', type: 'incidencias', generatedBy: 'Javier Flores', date: new Date(2025, 9, 1), status: 'generated' },
        { id: 'REP-002', title: 'Productividad de Técnicos (Sep)', type: 'tecnicos', generatedBy: 'Admin', date: new Date(2025, 8, 30), status: 'generated' },
        { id: 'REP-001', title: 'Borrador: Vencimiento Garantías', type: 'garantias', generatedBy: 'Admin', date: new Date(2025, 7, 10), status: 'draft' },
    ];

    let roles = [
        { id: 1, name: 'Administrador Principal', type: 'administrator', users: 1, status: 'active' },
        { id: 2, name: 'Técnico de Campo', type: 'technician', users: 5, status: 'active' },
        { id: 3, name: 'Asistente Contable', type: 'client', users: 2, status: 'inactive' },
    ];

    let recentActivities = [
        { iconClass: 'incident', title: 'Incidencia INC-005 creada', description: 'Error de Conexión en Sucursal 3', time: 'hace 5 minutos' },
        { iconClass: 'survey', title: 'Encuesta completada', description: 'TecnoGlobal S.A. calificó nuestro servicio', time: 'hace 1 hora' },
        { iconClass: 'review', title: 'Incidencia INC-004 en revisión', description: 'Asignada a María Rojas', time: 'hace 3 horas' },
        { iconClass: 'report', title: 'Reporte REP-003 generado', description: 'Histórico de Incidencias Q3 2025', time: 'hace 1 día' },
        { iconClass: 'client', title: 'Nuevo cliente inactivo', description: 'Gobierno de Costa Rica fue marcado como inactivo', time: 'hace 2 días' },
        { iconClass: 'warranty', title: 'Garantía WAR-003 actualizada', description: 'Servidor Dell R640 - 2025-12-31', time: 'hace 3 días' },
    ];


    // --- 2. GESTIÓN DE TEMAS Y SIDEBAR ---

    const body = document.body;
    const themeToggle = document.getElementById('themeToggle');
    const sidebarToggle = document.getElementById('toggleSidebar');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.getElementById('mainContent');
    const mobileMenuToggle = document.getElementById('mobileMenuToggle');
    const overlay = document.getElementById('overlay');

    // Cargar Tema Guardado
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);

    themeToggle.addEventListener('click', function() {
        if (body.getAttribute('data-theme') === 'dark') {
            body.setAttribute('data-theme', 'light');
            localStorage.setItem('theme', 'light');
        } else {
            body.setAttribute('data-theme', 'dark');
            localStorage.setItem('theme', 'dark');
        }
    });

    // Colapsar/Expandir Sidebar
    sidebarToggle.addEventListener('click', function() {
        sidebar.classList.toggle('collapsed');
        mainContent.classList.toggle('sidebar-collapsed');
    });

    // Toggle para menú móvil
    mobileMenuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('active');
        overlay.classList.toggle('active');
    });

    overlay.addEventListener('click', function() {
        sidebar.classList.remove('active');
        overlay.classList.remove('active');
    });


    // --- 3. GESTIÓN DE DROPDOWNS ---

    const settingsBtn = document.getElementById('settingsBtn');
    const settingsDropdown = document.getElementById('settingsDropdown');
    const profileBtn = document.getElementById('profileBtn');
    const profileDropdown = document.getElementById('profileDropdown');

    function toggleDropdown(dropdown) {
        dropdown.classList.toggle('show');
    }

    settingsBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleDropdown(settingsDropdown);
        profileDropdown.classList.remove('show'); // Cerrar el otro
    });

    profileBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        toggleDropdown(profileDropdown);
        settingsDropdown.classList.remove('show'); // Cerrar el otro
    });

    // Cerrar dropdowns al hacer clic fuera
    document.addEventListener('click', function(e) {
        if (!settingsDropdown.contains(e.target) && e.target !== settingsBtn) {
            settingsDropdown.classList.remove('show');
        }
        if (!profileDropdown.contains(e.target) && e.target !== profileBtn) {
            profileDropdown.classList.remove('show');
        }
    });


    // --- 4. GESTIÓN DE MODALES ---

    const modals = document.querySelectorAll('.profile-modal, .clients-modal, .incidents-modal, .warranties-modal, .reports-modal, .roles-modal, .email-modal');
    const modalOpeners = document.querySelectorAll('[data-modal]');
    const modalClosers = document.querySelectorAll('[data-modal-close]');

    // Función genérica para abrir modal
    function openModal(modalId) {
        document.getElementById(modalId).classList.add('show');
        body.style.overflow = 'hidden'; // Evita scroll en el fondo
    }

    // Función genérica para cerrar modal
    function closeModal(modalId) {
        document.getElementById(modalId).classList.remove('show');
        body.style.overflow = '';
    }

    // Asignar eventos a botones de apertura (menú lateral y dropdowns)
    modalOpeners.forEach(opener => {
        opener.addEventListener('click', function(e) {
            e.preventDefault();
            const modalId = opener.getAttribute('data-modal');
            openModal(modalId);
            // Cierra el sidebar si está activo en móvil
            sidebar.classList.remove('active');
            overlay.classList.remove('active');
            // Cierra dropdowns si están abiertos
            profileDropdown.classList.remove('show');
            settingsDropdown.classList.remove('show');
        });
    });

    // Asignar eventos a botones de cierre
    modalClosers.forEach(closer => {
        closer.addEventListener('click', function() {
            const modalId = closer.getAttribute('data-modal-close');
            closeModal(modalId);
        });
    });

    // Cerrar modal al hacer clic en el fondo gris (solo si no es el contenido)
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target.classList.contains('profile-modal') || e.target.classList.contains('clients-modal')) {
                closeModal(modal.id);
            }
        });
    });
    
    // Funciones específicas para Modales (para uso en cards y dropdown)
    window.openClientsModal = () => openModal('clientsModal');
    window.openWarrantiesModal = () => openModal('warrantiesModal');
    window.openIncidentsModal = () => openModal('incidentsModal');
    window.openReportsModal = () => openModal('reportsModal');
    window.openRolesModal = () => openModal('rolesModal');
    window.closeProfileModal = () => closeModal('profileModal'); // Para usar en logout
    
    // Gestor de Tabs dentro de Modales (Clientes, Incidencias, etc.)
    document.querySelectorAll('.clients-tabs, .incidents-tabs, .warranties-tabs, .reports-tabs, .roles-tabs').forEach(tabContainer => {
        tabContainer.addEventListener('click', function(e) {
            if (e.target.classList.contains('clients-tab')) {
                const activeTab = e.target;
                const tabGroup = activeTab.parentElement.querySelectorAll('.clients-tab');
                const contentGroup = activeTab.closest('.clients-modal-body').querySelectorAll('.clients-tab-content');
                const targetContent = document.querySelector(`[data-content="${activeTab.getAttribute('data-tab')}"]`);

                tabGroup.forEach(tab => tab.classList.remove('active'));
                contentGroup.forEach(content => content.classList.remove('active'));

                activeTab.classList.add('active');
                if (targetContent) {
                    targetContent.classList.add('active');
                }
                
                // Si es la lista de clientes, la repoblamos (simula refresco)
                if (activeTab.getAttribute('data-tab') === 'list-clients') {
                    renderClientsTable(clients);
                }
                 // Si es la lista de incidencias, la repoblamos
                if (activeTab.getAttribute('data-tab') === 'list-incidents') {
                    renderIncidentsTable(incidents);
                }
            }
        });
    });


    // --- 5. FUNCIONALIDAD DE CALENDARIO ---

    const calendarGrid = document.getElementById('calendarGrid');
    const currentMonthYearHeader = document.getElementById('currentMonthYear');
    const prevMonthBtn = document.getElementById('prevMonthBtn');
    const nextMonthBtn = document.getElementById('nextMonthBtn');
    const todayBtn = document.getElementById('todayBtn');

    let currentDate = new Date();
    let currentMonth = currentDate.getMonth();
    let currentYear = currentDate.getFullYear();

    const monthNames = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];

    function renderCalendar() {
        calendarGrid.innerHTML = `
            <div class="calendar-day-header">Dom</div>
            <div class="calendar-day-header">Lun</div>
            <div class="calendar-day-header">Mar</div>
            <div class="calendar-day-header">Mié</div>
            <div class="calendar-day-header">Jue</div>
            <div class="calendar-day-header">Vie</div>
            <div class="calendar-day-header">Sáb</div>
        `;

        currentMonthYearHeader.textContent = `${monthNames[currentMonth]} ${currentYear}`;

        const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay(); // 0 (Dom) - 6 (Sáb)
        const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
        const daysInPrevMonth = new Date(currentYear, currentMonth, 0).getDate();
        const today = new Date();

        // Rellenar días del mes anterior
        for (let i = firstDayOfMonth; i > 0; i--) {
            const day = daysInPrevMonth - i + 1;
            const dayElement = document.createElement('div');
            dayElement.classList.add('calendar-day', 'other-month');
            dayElement.innerHTML = `<div class="calendar-day-number">${day}</div>`;
            calendarGrid.appendChild(dayElement);
        }

        // Rellenar días del mes actual
        for (let day = 1; day <= daysInMonth; day++) {
            const dayDate = new Date(currentYear, currentMonth, day);
            const dayElement = document.createElement('div');
            dayElement.classList.add('calendar-day');

            if (dayDate.toDateString() === today.toDateString()) {
                dayElement.classList.add('today');
            }

            dayElement.innerHTML = `<div class="calendar-day-number">${day}</div>`;

            // Agregar eventos/incidencias
            const events = incidents.filter(incident => 
                incident.date.getDate() === day &&
                incident.date.getMonth() === currentMonth &&
                incident.date.getFullYear() === currentYear
            );

            events.sort((a, b) => {
                // Ordenar por prioridad: urgente, alta (simularemos con pending), revision, resuelto
                const order = { 'urgente': 1, 'alta': 2, 'revision': 3, 'resuelto': 4, 'media': 5, 'baja': 6, 'pendiente': 7 };
                return order[a.priority] - order[b.priority];
            });

            events.forEach(event => {
                const eventElement = document.createElement('div');
                eventElement.classList.add('calendar-event', event.status);
                eventElement.textContent = event.title;
                dayElement.appendChild(eventElement);
            });

            calendarGrid.appendChild(dayElement);
        }

        // Rellenar días del mes siguiente
        const totalDays = firstDayOfMonth + daysInMonth;
        const remainingDays = 42 - totalDays; // Aseguramos 6 filas completas

        for (let i = 1; i <= remainingDays; i++) {
            const dayElement = document.createElement('div');
            dayElement.classList.add('calendar-day', 'other-month');
            dayElement.innerHTML = `<div class="calendar-day-number">${i}</div>`;
            calendarGrid.appendChild(dayElement);
        }
    }

    prevMonthBtn.addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar();
    });

    nextMonthBtn.addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar();
    });
    
    todayBtn.addEventListener('click', () => {
        const today = new Date();
        currentMonth = today.getMonth();
        currentYear = today.getFullYear();
        renderCalendar();
    });


    // --- 6. FUNCIONALIDAD DE ACTIVIDADES RECIENTES ---
    
    const activitiesList = document.getElementById('activitiesList');

    function renderRecentActivities() {
        activitiesList.innerHTML = ''; // Limpiar lista
        
        recentActivities.forEach(activity => {
            const item = document.createElement('div');
            item.classList.add('activity-item');
            item.innerHTML = `
                <div class="activity-icon ${activity.iconClass}"><i class="fas fa-info-circle"></i></div>
                <div class="activity-content">
                    <div class="activity-title">${activity.title}</div>
                    <div class="activity-description">${activity.description}</div>
                    <div class="activity-time">${activity.time}</div>
                </div>
            `;
            activitiesList.appendChild(item);
        });
    }


    // --- 7. FUNCIONALIDAD DE TABLA DE CLIENTES ---

    const clientsTableBody = document.getElementById('clientsTableBody');

    function renderClientsTable(data) {
        clientsTableBody.innerHTML = '';
        
        data.forEach(client => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td>
                    <div class="client-info">
                        <img src="https://via.placeholder.com/40" alt="${client.name}" class="client-avatar-small">
                        <span>${client.name}</span>
                    </div>
                </td>
                <td>${client.identifier}</td>
                <td><span class="warranty-type ${client.type}">${client.type.charAt(0).toUpperCase() + client.type.slice(1)}</span></td>
                <td>${client.contact}</td>
                <td><span class="status-badge ${client.status}">${client.status === 'active' ? 'Activo' : 'Inactivo'}</span></td>
                <td>
                    <div class="client-actions">
                        <button class="action-btn edit" title="Editar"><i class="fas fa-edit"></i></button>
                        <button class="action-btn toggle ${client.status === 'active' ? 'active' : ''}" title="${client.status === 'active' ? 'Desactivar' : 'Activar'}"><i class="fas ${client.status === 'active' ? 'fa-toggle-on' : 'fa-toggle-off'}"></i></button>
                    </div>
                </td>
            `;
            clientsTableBody.appendChild(row);
        });
    }
    
    // Función de búsqueda para clientes
    document.getElementById('clientSearchInput').addEventListener('keyup', function() {
        const query = this.value.toLowerCase();
        const filteredClients = clients.filter(client => 
            client.name.toLowerCase().includes(query) || 
            client.identifier.toLowerCase().includes(query)
        );
        renderClientsTable(filteredClients);
    });

    // --- 8. FUNCIONALIDAD DE TABLA DE INCIDENCIAS ---

    const incidentsTableBody = document.getElementById('incidentsTableBody');

    function renderIncidentsTable(data) {
        incidentsTableBody.innerHTML = '';
        
        data.forEach(incident => {
            const row = document.createElement('tr');
            row.innerHTML = `
                <td><span class="incident-id">${incident.id}</span></td>
                <td><span class="incident-title">${incident.title}</span><span class="incident-description">${incident.description}</span></td>
                <td>${incident.client}</td>
                <td>${incident.technician}</td>
                <td><span class="status-badge incident-badge ${incident.priority}">${incident.priority.charAt(0).toUpperCase() + incident.priority.slice(1)}</span></td>
                <td><span class="status-badge incident-status ${incident.status}">${incident.status.charAt(0).toUpperCase() + incident.status.slice(1)}</span></td>
                <td>${incident.date.toLocaleDateString('es-ES')}</td>
                <td>
                    <div class="incident-actions">
                        <button class="action-btn edit" title="Ver Detalles"><i class="fas fa-eye"></i></button>
                        <button class="btn-info action-btn" title="Enviar Correo" onclick="openEmailModalWithIncident('${incident.id}', '${incident.client}')"><i class="fas fa-envelope"></i></button>
                    </div>
                </td>
            `;
            incidentsTableBody.appendChild(row);
        });
    }
    
    // Función de filtrado para incidencias (por estado y prioridad)
    function filterIncidents() {
        const query = document.getElementById('incidentSearchInput').value.toLowerCase();
        const statusFilter = document.getElementById('incidentFilterStatus').value;
        const priorityFilter = document.getElementById('incidentFilterPriority').value;

        const filtered = incidents.filter(incident => {
            const matchesSearch = incident.id.toLowerCase().includes(query) ||
                                  incident.title.toLowerCase().includes(query) ||
                                  incident.client.toLowerCase().includes(query);
            const matchesStatus = statusFilter === '' || incident.status === statusFilter;
            const matchesPriority = priorityFilter === '' || incident.priority === priorityFilter;
            
            return matchesSearch && matchesStatus && matchesPriority;
        });

        renderIncidentsTable(filtered);
    }
    
    document.getElementById('incidentFilterStatus').addEventListener('change', filterIncidents);
    document.getElementById('incidentFilterPriority').addEventListener('change', filterIncidents);
    document.getElementById('incidentSearchInput').addEventListener('keyup', filterIncidents);

    
    // --- 9. OTRAS UTILIDADES ---

    function showNotification(message, type = 'info') {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.className = `notification show ${type}`;
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
    window.showNotification = showNotification; // Hacerla global para usar en el html de prueba

    function updateStats() {
        // Contamos cuántas incidencias están pendientes
        const pendingIncidents = incidents.filter(inc => inc.status === 'pendiente').length;

        // Update stats counts
        document.getElementById('clientsCount').textContent = clients.length;
        document.getElementById('warrantiesCount').textContent = warranties.filter(w => w.status === 'active').length;
        document.getElementById('incidentsCount').textContent = pendingIncidents;
        document.getElementById('reportsCount').textContent = reports.filter(r => r.status === 'generated').length;
    }

    // Lógica de logout (simulada)
    document.getElementById('logoutBtn').addEventListener('click', function() {
        if (confirm('¿Está seguro de que desea cerrar sesión?')) {
            showNotification('Sesión cerrada correctamente', 'success');
        }
    });
    
    document.getElementById('dropdownLogoutBtn').addEventListener('click', function() {
        if (confirm('¿Está seguro de que desea cerrar sesión?')) {
            showNotification('Sesión cerrada correctamente', 'success');
        }
    });

    document.getElementById('logoutFromProfileBtn').addEventListener('click', function() {
        if (confirm('¿Está seguro de que desea cerrar sesión?')) {
            closeProfileModal();
            showNotification('Sesión cerrada correctamente', 'success');
        }
    });
    
    // Handle stat card clicks to open respective modals
    document.getElementById('clientsCard').addEventListener('click', window.openClientsModal);
    document.getElementById('warrantiesCard').addEventListener('click', window.openWarrantiesModal);
    document.getElementById('incidentsCard').addEventListener('click', window.openIncidentsModal);
    document.getElementById('reportsCard').addEventListener('click', window.openReportsModal);
    
    // Initialize the dashboard
    renderCalendar();
    renderRecentActivities();
    updateStats();
    // No llamo a renderClientsTable/IncidentsTable aquí, se llama al abrir el modal por primera vez
});

// Implementación de email (simulada, requiere EmailJS en un entorno real)
function openEmailModalWithIncident(incidentId, clientName) {
    const emailModal = document.getElementById('emailModal');
    const emailToInput = document.getElementById('emailTo');
    const emailSubjectInput = document.getElementById('emailSubject');
    const emailBodyInput = document.getElementById('emailBody');
    const emailAttachmentsDiv = document.getElementById('emailAttachments');
    
    // Limpiar campos
    emailToInput.value = '';
    emailBodyInput.value = `Estimado ${clientName},\n\nLe escribimos en relación a la incidencia ${incidentId}.\n\nSaludos,\nEquipo de Soporte Quantium.`;
    emailSubjectInput.value = `Actualización de Incidencia ${incidentId}: ${clientName}`;
    emailAttachmentsDiv.innerHTML = '';
    
    // En un caso real, buscaríamos el email del cliente. Aquí simulamos.
    emailToInput.value = 'cliente@ejemplo.com';
    
    // Simular archivo adjunto (e.g., PDF de un informe)
    emailAttachmentsDiv.innerHTML = `
        <div class="email-attachment">
            <i class="fas fa-file-pdf"></i>
            <span>${incidentId}_Informe.pdf</span>
        </div>
    `;

    document.getElementById('emailModal').classList.add('show');
}

document.getElementById('emailForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const sendEmailBtn = document.getElementById('sendEmailBtn');
    sendEmailBtn.classList.add('processing');
    sendEmailBtn.disabled = true;
    
    // Simulamos el envío con un timeout
    setTimeout(() => {
        sendEmailBtn.classList.remove('processing');
        sendEmailBtn.disabled = false;
        
        showNotification('Correo enviado correctamente.', 'success');
        document.getElementById('emailModal').classList.remove('show');
    }, 1500);
});