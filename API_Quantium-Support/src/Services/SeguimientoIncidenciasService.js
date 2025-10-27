const { models } = require('../Utils/sequelize');
const { NotFoundError, ValidationError, InternalServerError } = require('../Errors/AppError');

class SeguimientoIncidenciasService {
  static async getAll() { try { return await models.SeguimientoIncidencias.findAll(); } catch { throw new InternalServerError('No se pudo obtener el seguimiento.'); } }
  static async getById(id) { try { const row = await models.SeguimientoIncidencias.findByPk(id); if (!row) throw new NotFoundError('Seguimiento no encontrado.'); return row; } catch { throw new InternalServerError('No se pudo obtener el seguimiento.'); } }
  static async create(data) { try { return await models.SeguimientoIncidencias.create(data); } catch (e) { if (e.name==='SequelizeForeignKeyConstraintError') throw new ValidationError('Relación inválida.'); throw new InternalServerError('No se pudo crear el seguimiento.'); } }
  static async update(id, data) { try { const row = await models.SeguimientoIncidencias.findByPk(id); if (!row) throw new NotFoundError('Seguimiento no encontrado.'); return await row.update(data); } catch (e) { if (e.name==='SequelizeForeignKeyConstraintError') throw new ValidationError('Relación inválida.'); throw new InternalServerError('No se pudo actualizar el seguimiento.'); } }
  static async delete(id) { try { const row = await models.SeguimientoIncidencias.findByPk(id); if (!row) throw new NotFoundError('Seguimiento no encontrado.'); await row.destroy(); return true; } catch { throw new InternalServerError('No se pudo eliminar el seguimiento.'); } }
}

module.exports = SeguimientoIncidenciasService;
