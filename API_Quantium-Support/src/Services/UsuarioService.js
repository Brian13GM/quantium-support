const { models } = require('../Utils/sequelize');
const { NotFoundError, ValidationError, InternalServerError } = require('../Errors/AppError');
const { logger } = require('../Utils/logger');
const { hashPassword } = require('../Utils/passwordUtils');

class UsuarioService {
  static async getAll() {
    try {
      return await models.Usuarios.findAll();
    } catch (err) {
      logger.error(`Error al obtener usuarios: ${err.message}`);
      throw new InternalServerError('No se pudieron obtener los usuarios.');
    }
  }

  static async getById(id) {
    try {
      const usuario = await models.Usuarios.findByPk(id);
      if (!usuario) {
        throw new NotFoundError('Usuario no encontrado.');
      }
      return usuario;
    } catch (err) {
      logger.error(`Error al obtener el usuario con ID ${id}: ${err.message}`);
      throw new InternalServerError('No se pudo obtener el usuario.');
    }
  }

  static async findByEmail(email) {
    try {
      const usuario = await models.Usuarios.findOne({ where: { email } });
      if (!usuario) {
        throw new NotFoundError('Usuario no encontrado.');
      }
      return usuario;
    } catch (err) {
      logger.error(`Error al buscar usuario por email ${email}: ${err.message}`);
      throw new InternalServerError('No se pudo buscar el usuario.');
    }
  }

  static async create(data) {
    try {
      if (data.password) {
        data.password = await hashPassword(data.password);
      }
      // rolId no debe ser obligatorio en el registro; por defecto 3 (cliente)
      if (data.rolId == null) {
        data.rolId = 3;
      }
      return await models.Usuarios.create(data);
    } catch (err) {
      if (err.name === 'SequelizeUniqueConstraintError') {
        logger.error(`Error de unicidad al crear usuario: ${err.message}`);
        throw new ValidationError('El usuario ya existe.');
      }
      if (err.name === 'SequelizeForeignKeyConstraintError') {
        logger.error(`Violación de clave foránea al crear usuario: ${err.message}`);
        throw new ValidationError('No se pudo crear el usuario debido a una relación inválida.');
      }
      logger.error(`Error al crear usuario: ${err.message}`);
      throw new InternalServerError('No se pudo crear el usuario.');
    }
  }

  static async update(id, data) {
    try {
      const usuario = await models.Usuarios.findByPk(id);
      if (!usuario) {
        throw new NotFoundError('Usuario no encontrado.');
      }
      if (data.password) {
        data.password = await hashPassword(data.password);
      }
      return await usuario.update(data);
    } catch (err) {
      if (err.name === 'SequelizeUniqueConstraintError') {
        logger.error(`Error de unicidad al actualizar usuario con ID ${id}: ${err.message}`);
        throw new ValidationError('El usuario ya existe.');
      }
      if (err.name === 'SequelizeForeignKeyConstraintError') {
        logger.error(`Violación de clave foránea al actualizar usuario con ID ${id}: ${err.message}`);
        throw new ValidationError('No se pudo actualizar el usuario debido a una relación inválida.');
      }
      logger.error(`Error al actualizar usuario con ID ${id}: ${err.message}`);
      throw new InternalServerError('No se pudo actualizar el usuario.');
    }
  }

  static async delete(id) {
    try {
      const usuario = await models.Usuarios.findByPk(id);
      if (!usuario) {
        throw new NotFoundError('Usuario no encontrado.');
      }
      await usuario.destroy();
      return true;
    } catch (err) {
      if (err.name === 'SequelizeForeignKeyConstraintError') {
        logger.error(`Violación de clave foránea al eliminar usuario con ID ${id}: ${err.message}`);
        throw new ValidationError('No se puede eliminar el usuario debido a una relación existente.');
      }
      logger.error(`Error al eliminar usuario con ID ${id}: ${err.message}`);
      throw new InternalServerError('No se pudo eliminar el usuario.');
    }
  }
}

module.exports = UsuarioService;