const SeguimientoIncidenciasService = require('../Services/SeguimientoIncidenciasService');

class SeguimientoIncidenciasController {
  static async getAll(req, res, next) { try { res.json(await SeguimientoIncidenciasService.getAll()); } catch (e) { next(e); } }
  static async getById(req, res, next) { try { res.json(await SeguimientoIncidenciasService.getById(req.params.id)); } catch (e) { next(e); } }
  static async create(req, res, next) { try { res.status(201).json(await SeguimientoIncidenciasService.create(req.body)); } catch (e) { next(e); } }
  static async update(req, res, next) { try { res.json(await SeguimientoIncidenciasService.update(req.params.id, req.body)); } catch (e) { next(e); } }
  static async delete(req, res, next) { try { await SeguimientoIncidenciasService.delete(req.params.id); res.status(204).send(); } catch (e) { next(e); } }
}

module.exports = SeguimientoIncidenciasController;
