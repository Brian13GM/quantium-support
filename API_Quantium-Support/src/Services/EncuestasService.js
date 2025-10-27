const { models } = require('../Utils/sequelize');
const { NotFoundError, ValidationError, InternalServerError } = require('../Errors/AppError');
const { logger } = require('../Utils/logger');

class EncuestasService {
  static async getAll() {
    try { return await models.Encuestas.findAll(); }
    catch (err) { logger.error(`Error al obtener encuestas: ${err.message}`); throw new InternalServerError('No se pudieron obtener las encuestas.'); }
  }
  static async getById(id) {
    try {
      const row = await models.Encuestas.findByPk(id);
      if (!row) throw new NotFoundError('Encuesta no encontrada.');
      return row;
    } catch (err) { logger.error(`Error al obtener encuesta ${id}: ${err.message}`); throw new InternalServerError('No se pudo obtener la encuesta.'); }
  }
  static async create(data) {
    try { return await models.Encuestas.create(data); }
    catch (err) {
      if (err.name === 'SequelizeForeignKeyConstraintError') { logger.error(`FK inválida al crear encuesta: ${err.message}`); throw new ValidationError('Relación inválida.'); }
      throw new InternalServerError('No se pudo crear la encuesta.');
    }
  }
  static async update(id, data) {
    try {
      const row = await models.Encuestas.findByPk(id);
      if (!row) throw new NotFoundError('Encuesta no encontrada.');
      return await row.update(data);
    } catch (err) {
      if (err.name === 'SequelizeForeignKeyConstraintError') { logger.error(`FK inválida al actualizar encuesta ${id}: ${err.message}`); throw new ValidationError('Relación inválida.'); }
      throw new InternalServerError('No se pudo actualizar la encuesta.');
    }
  }
  static async delete(id) {
    try {
      const row = await models.Encuestas.findByPk(id);
      if (!row) throw new NotFoundError('Encuesta no encontrada.');
      await row.destroy(); return true;
    } catch (err) { throw new InternalServerError('No se pudo eliminar la encuesta.'); }
  }
}

module.exports = EncuestasService;
