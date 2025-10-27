const AdjuntosIncidenciasService = require('../Services/AdjuntosIncidenciasService');

class AdjuntosIncidenciasController {
  static async getAll(req, res, next) {
    try {
      const rows = await AdjuntosIncidenciasService.getAll();
      res.json(rows);
    } catch (err) { next(err); }
  }

  static async getById(req, res, next) {
    try {
      const row = await AdjuntosIncidenciasService.getById(req.params.id);
      res.json(row);
    } catch (err) { next(err); }
  }

  static async create(req, res, next) {
    try {
      const created = await AdjuntosIncidenciasService.create(req.body);
      res.status(201).json(created);
    } catch (err) { next(err); }
  }

  static async update(req, res, next) {
    try {
      const updated = await AdjuntosIncidenciasService.update(req.params.id, req.body);
      res.json(updated);
    } catch (err) { next(err); }
  }

  static async delete(req, res, next) {
    try {
      await AdjuntosIncidenciasService.delete(req.params.id);
      res.status(204).send();
    } catch (err) { next(err); }
  }
}

module.exports = AdjuntosIncidenciasController;
