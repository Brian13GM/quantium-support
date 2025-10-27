const IncidenciasService = require('../Services/IncidenciasService');

class IncidenciasController {
  static async getAll(req, res, next) { try { res.json(await IncidenciasService.getAll()); } catch (e) { next(e); } }
  static async getById(req, res, next) { try { res.json(await IncidenciasService.getById(req.params.id)); } catch (e) { next(e); } }
  static async create(req, res, next) { try { res.status(201).json(await IncidenciasService.create(req.body)); } catch (e) { next(e); } }
  static async update(req, res, next) { try { res.json(await IncidenciasService.update(req.params.id, req.body)); } catch (e) { next(e); } }
  static async delete(req, res, next) { try { await IncidenciasService.delete(req.params.id); res.status(204).send(); } catch (e) { next(e); } }
}

module.exports = IncidenciasController;
