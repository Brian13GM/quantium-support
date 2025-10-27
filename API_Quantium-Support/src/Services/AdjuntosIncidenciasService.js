const { models } = require('../Utils/sequelize');
const { NotFoundError, ValidationError, InternalServerError } = require('../Errors/AppError');
const { logger } = require('../Utils/logger');

class AdjuntosIncidenciasService {
  static async getAll() {
    try {
      return await models.AdjuntosIncidencias.findAll();
    } catch (err) {
      logger.error(`Error al obtener adjuntos: ${err.message}`);
      throw new InternalServerError('No se pudieron obtener los adjuntos.');
    }
  }

  static async getById(id) {
    try {
      const item = await models.AdjuntosIncidencias.findByPk(id);
      if (!item) throw new NotFoundError('Adjunto no encontrado.');
      return item;
    } catch (err) {
      logger.error(`Error al obtener adjunto con ID ${id}: ${err.message}`);
      throw new InternalServerError('No se pudo obtener el adjunto.');
    }
  }

  static async create(data) {
    try {
      return await models.AdjuntosIncidencias.create(data);
    } catch (err) {
      if (err.name === 'SequelizeForeignKeyConstraintError') {
        logger.error(`FK inválida al crear adjunto: ${err.message}`);
        throw new ValidationError('Relación inválida.');
      }
      logger.error(`Error al crear adjunto: ${err.message}`);
      throw new InternalServerError('No se pudo crear el adjunto.');
    }
  }

  static async update(id, data) {
    try {
      const item = await models.AdjuntosIncidencias.findByPk(id);
      if (!item) throw new NotFoundError('Adjunto no encontrado.');
      return await item.update(data);
    } catch (err) {
      if (err.name === 'SequelizeForeignKeyConstraintError') {
        logger.error(`FK inválida al actualizar adjunto ${id}: ${err.message}`);
        throw new ValidationError('Relación inválida.');
      }
      logger.error(`Error al actualizar adjunto ${id}: ${err.message}`);
      throw new InternalServerError('No se pudo actualizar el adjunto.');
    }
  }

  static async delete(id) {
    try {
      const item = await models.AdjuntosIncidencias.findByPk(id);
      if (!item) throw new NotFoundError('Adjunto no encontrado.');
      await item.destroy();
      return true;
    } catch (err) {
      logger.error(`Error al eliminar adjunto ${id}: ${err.message}`);
      throw new InternalServerError('No se pudo eliminar el adjunto.');
    }
  }
}

module.exports = AdjuntosIncidenciasService;
