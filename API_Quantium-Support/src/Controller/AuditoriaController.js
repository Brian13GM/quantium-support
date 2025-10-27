const AuditoriaService = require('../Services/AuditoriaService');
const { NotFoundError, ValidationError, InternalServerError } = require('../Errors/AppError');

class AuditoriaController {
  static async getAll(req, res, next) {
    try {
      const auditorias = await AuditoriaService.getAll();
      res.json(auditorias);
    } catch (err) {
      next(err);
    }
  }

  static async getById(req, res, next) {
    try {
      const auditoria = await AuditoriaService.getById(req.params.id);
      res.json(auditoria);
    } catch (err) {
      next(err);
    }
  }

  static async create(req, res, next) {
    try {
      const nuevaAuditoria = await AuditoriaService.create(req.body);
      res.status(201).json(nuevaAuditoria);
    } catch (err) {
      next(err);
    }
  }

  static async update(req, res, next) {
    try {
      const auditoriaActualizada = await AuditoriaService.update(req.params.id, req.body);
      res.json(auditoriaActualizada);
    } catch (err) {
      next(err);
    }
  }

  static async delete(req, res, next) {
    try {
      await AuditoriaService.delete(req.params.id);
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  }
}

module.exports = AuditoriaController;