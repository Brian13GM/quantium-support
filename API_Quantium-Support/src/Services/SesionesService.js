const { models } = require('../Utils/sequelize');
const { NotFoundError, ValidationError, InternalServerError } = require('../Errors/AppError');

class SesionesService {
  static async getAll() { try { return await models.Sesiones.findAll(); } catch { throw new InternalServerError('No se pudieron obtener las sesiones.'); } }
  static async getById(id) { try { const row = await models.Sesiones.findByPk(id); if (!row) throw new NotFoundError('Sesión no encontrada.'); return row; } catch { throw new InternalServerError('No se pudo obtener la sesión.'); } }
  static async create(data) { try { return await models.Sesiones.create(data); } catch (e) { if (e.name==='SequelizeForeignKeyConstraintError') throw new ValidationError('Relación inválida.'); throw new InternalServerError('No se pudo crear la sesión.'); } }
  static async update(id, data) { try { const row = await models.Sesiones.findByPk(id); if (!row) throw new NotFoundError('Sesión no encontrada.'); return await row.update(data); } catch (e) { if (e.name==='SequelizeForeignKeyConstraintError') throw new ValidationError('Relación inválida.'); throw new InternalServerError('No se pudo actualizar la sesión.'); } }
  static async delete(id) { try { const row = await models.Sesiones.findByPk(id); if (!row) throw new NotFoundError('Sesión no encontrada.'); await row.destroy(); return true; } catch { throw new InternalServerError('No se pudo eliminar la sesión.'); } }
}

module.exports = SesionesService;
