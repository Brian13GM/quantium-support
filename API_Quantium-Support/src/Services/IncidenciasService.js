const { models } = require('../Utils/sequelize');
const { NotFoundError, ValidationError, InternalServerError } = require('../Errors/AppError');
const { logger } = require('../Utils/logger');

class IncidenciasService {
  static async getAll() { try { return await models.Incidencias.findAll(); } catch (e) { logger.error(e.message); throw new InternalServerError('No se pudieron obtener las incidencias.'); } }
  static async getById(id) { try { const row = await models.Incidencias.findByPk(id); if (!row) throw new NotFoundError('Incidencia no encontrada.'); return row; } catch (e) { throw new InternalServerError('No se pudo obtener la incidencia.'); } }
  static async create(data) { try { return await models.Incidencias.create(data); } catch (e) { if (e.name==='SequelizeForeignKeyConstraintError') throw new ValidationError('Relación inválida.'); throw new InternalServerError('No se pudo crear la incidencia.'); } }
  static async update(id, data) { try { const row = await models.Incidencias.findByPk(id); if (!row) throw new NotFoundError('Incidencia no encontrada.'); return await row.update(data); } catch (e) { if (e.name==='SequelizeForeignKeyConstraintError') throw new ValidationError('Relación inválida.'); throw new InternalServerError('No se pudo actualizar la incidencia.'); } }
  static async delete(id) { try { const row = await models.Incidencias.findByPk(id); if (!row) throw new NotFoundError('Incidencia no encontrada.'); await row.destroy(); return true; } catch (e) { throw new InternalServerError('No se pudo eliminar la incidencia.'); } }
}

module.exports = IncidenciasService;
