const { models } = require('../Utils/sequelize');
const { NotFoundError, ValidationError, InternalServerError } = require('../Errors/AppError');
const { logger } = require('../Utils/logger');

class GarantiasService {
  static async getAll() { try { return await models.Garantias.findAll(); } catch (e) { logger.error(e.message); throw new InternalServerError('No se pudieron obtener las garantías.'); } }
  static async getById(id) { try { const row = await models.Garantias.findByPk(id); if (!row) throw new NotFoundError('Garantía no encontrada.'); return row; } catch (e) { throw new InternalServerError('No se pudo obtener la garantía.'); } }
  static async create(data) { try { return await models.Garantias.create(data); } catch (e) { if (e.name==='SequelizeForeignKeyConstraintError') throw new ValidationError('Relación inválida.'); throw new InternalServerError('No se pudo crear la garantía.'); } }
  static async update(id, data) { try { const row = await models.Garantias.findByPk(id); if (!row) throw new NotFoundError('Garantía no encontrada.'); return await row.update(data); } catch (e) { if (e.name==='SequelizeForeignKeyConstraintError') throw new ValidationError('Relación inválida.'); throw new InternalServerError('No se pudo actualizar la garantía.'); } }
  static async delete(id) { try { const row = await models.Garantias.findByPk(id); if (!row) throw new NotFoundError('Garantía no encontrada.'); await row.destroy(); return true; } catch (e) { throw new InternalServerError('No se pudo eliminar la garantía.'); } }
}

module.exports = GarantiasService;
