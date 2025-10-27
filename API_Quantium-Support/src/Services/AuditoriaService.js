const { models } = require('../Utils/sequelize');
const { NotFoundError, ValidationError, InternalServerError } = require('../Errors/AppError');
const { logger } = require('../Utils/logger');

class AuditoriaService {
  static async getAll() {
    try {
      return await models.Auditoria.findAll();
    } catch (err) {
      logger.error(`Error al obtener auditorías: ${err.message}`);
      throw new InternalServerError('No se pudieron obtener las auditorías.');
    }
  }

  static async getById(id) {
    try {
      const auditoria = await models.Auditoria.findByPk(id);
      if (!auditoria) {
        throw new NotFoundError('Auditoría no encontrada.');
      }
      return auditoria;
    } catch (err) {
      logger.error(`Error al obtener la auditoría con ID ${id}: ${err.message}`);
      throw new InternalServerError('No se pudo obtener la auditoría.');
    }
  }

  static async create(data) {
    try {
      return await models.Auditoria.create(data);
    } catch (err) {
      if (err.name === 'SequelizeUniqueConstraintError') {
        logger.error(`Error de unicidad al crear auditoría: ${err.message}`);
        throw new ValidationError('El registro ya existe.');
      }
      if (err.name === 'SequelizeForeignKeyConstraintError') {
        logger.error(`Violación de clave foránea al crear auditoría: ${err.message}`);
        throw new ValidationError('No se pudo crear la auditoría debido a una relación inválida.');
      }
      logger.error(`Error al crear auditoría: ${err.message}`);
      throw new InternalServerError('No se pudo crear la auditoría.');
    }
  }

  static async update(id, data) {
    try {
      const auditoria = await models.Auditoria.findByPk(id);
      if (!auditoria) {
        throw new NotFoundError('Auditoría no encontrada.');
      }
      return await auditoria.update(data);
    } catch (err) {
      if (err.name === 'SequelizeUniqueConstraintError') {
        logger.error(`Error de unicidad al actualizar auditoría con ID ${id}: ${err.message}`);
        throw new ValidationError('El registro ya existe.');
      }
      if (err.name === 'SequelizeForeignKeyConstraintError') {
        logger.error(`Violación de clave foránea al actualizar auditoría con ID ${id}: ${err.message}`);
        throw new ValidationError('No se pudo actualizar la auditoría debido a una relación inválida.');
      }
      logger.error(`Error al actualizar auditoría con ID ${id}: ${err.message}`);
      throw new InternalServerError('No se pudo actualizar la auditoría.');
    }
  }

  static async delete(id) {
    try {
      const auditoria = await models.Auditoria.findByPk(id);
      if (!auditoria) {
        throw new NotFoundError('Auditoría no encontrada.');
      }
      await auditoria.destroy();
      return true;
    } catch (err) {
      if (err.name === 'SequelizeForeignKeyConstraintError') {
        logger.error(`Violación de clave foránea al eliminar auditoría con ID ${id}: ${err.message}`);
        throw new ValidationError('No se puede eliminar la auditoría debido a una relación existente.');
      }
      logger.error(`Error al eliminar auditoría con ID ${id}: ${err.message}`);
      throw new InternalServerError('No se pudo eliminar la auditoría.');
    }
  }
}

module.exports = AuditoriaService;