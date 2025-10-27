const { models } = require('../Utils/sequelize');
const { NotFoundError, ValidationError, InternalServerError } = require('../Errors/AppError');

class RolesService {
  static async getAll() { try { return await models.Roles.findAll(); } catch { throw new InternalServerError('No se pudieron obtener los roles.'); } }
  static async getById(id) { try { const row = await models.Roles.findByPk(id); if (!row) throw new NotFoundError('Rol no encontrado.'); return row; } catch { throw new InternalServerError('No se pudo obtener el rol.'); } }
  static async create(data) { try { return await models.Roles.create(data); } catch (e) { if (e.name==='SequelizeUniqueConstraintError') throw new ValidationError('El rol ya existe.'); throw new InternalServerError('No se pudo crear el rol.'); } }
  static async update(id, data) { try { const row = await models.Roles.findByPk(id); if (!row) throw new NotFoundError('Rol no encontrado.'); return await row.update(data); } catch (e) { if (e.name==='SequelizeUniqueConstraintError') throw new ValidationError('Nombre de rol duplicado.'); throw new InternalServerError('No se pudo actualizar el rol.'); } }
  static async delete(id) { try { const row = await models.Roles.findByPk(id); if (!row) throw new NotFoundError('Rol no encontrado.'); await row.destroy(); return true; } catch { throw new InternalServerError('No se pudo eliminar el rol.'); } }
}

module.exports = RolesService;
