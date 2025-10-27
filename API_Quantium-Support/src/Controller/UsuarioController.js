const UsuarioService = require('../Services/UsuarioService');
const { NotFoundError, ValidationError, InternalServerError } = require('../Errors/AppError');

class UsuarioController {
  static async getAll(req, res, next) {
    try {
      const usuarios = await UsuarioService.getAll();
      res.json(usuarios);
    } catch (err) {
      next(err);
    }
  }

  static async getById(req, res, next) {
    try {
      const usuario = await UsuarioService.getById(req.params.id);
      res.json(usuario);
    } catch (err) {
      next(err);
    }
  }

  static async create(req, res, next) {
    try {
      const nuevoUsuario = await UsuarioService.create(req.body);
      res.status(201).json(nuevoUsuario);
    } catch (err) {
      next(err);
    }
  }

  static async update(req, res, next) {
    try {
      const usuarioActualizado = await UsuarioService.update(req.params.id, req.body);
      res.json(usuarioActualizado);
    } catch (err) {
      next(err);
    }
  }

  static async delete(req, res, next) {
    try {
      await UsuarioService.delete(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}

module.exports = UsuarioController;