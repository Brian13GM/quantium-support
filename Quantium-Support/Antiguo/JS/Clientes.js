class Clientes {
    constructor(storageKey = 'dash_clients_v1') {
        this.storageKey = storageKey;
        this.clients = this._load();
    }

    _load() {
        try {
            const raw = localStorage.getItem(this.storageKey);
            return raw ? JSON.parse(raw) : [];
        } catch {
            return [];
        }
    }

    _save() {
        localStorage.setItem(this.storageKey, JSON.stringify(this.clients));
    }

    generarId() {
        const n = this.clients.length + 1;
        return `CL-${String(n).padStart(3, '0')}`;
    }

    obtenerTodos() {
        return [...this.clients];
    }

    agregar(client) {
        client.id = client.id || this.generarId();
        client.createdAt = client.createdAt || new Date().toISOString();
        this.clients.push(client);
        this._save();
        return client;
    }

    actualizar(id, cambios) {
        const i = this.clients.findIndex(c => c.id === id);
        if (i === -1) return null;
        this.clients[i] = { ...this.clients[i], ...cambios };
        this._save();
        return this.clients[i];
    }

    eliminar(id) {
        const before = this.clients.length;
        this.clients = this.clients.filter(c => c.id !== id);
        if (this.clients.length !== before) this._save();
    }

    buscarPorId(id) {
        return this.clients.find(c => c.id === id) || null;
    }
}

// Exponer globalmente para usar desde script.js sin módulos
window.Clientes = Clientes;