const GarantiasService = require('../Services/GarantiasService');

class GarantiasController {
  static async getAll(req, res, next) { try { res.json(await GarantiasService.getAll()); } catch (e) { next(e); } }
  static async getById(req, res, next) { try { res.json(await GarantiasService.getById(req.params.id)); } catch (e) { next(e); } }
  static async create(req, res, next) { try { res.status(201).json(await GarantiasService.create(req.body)); } catch (e) { next(e); } }
  static async update(req, res, next) { try { res.json(await GarantiasService.update(req.params.id, req.body)); } catch (e) { next(e); } }
  static async delete(req, res, next) { try { await GarantiasService.delete(req.params.id); res.status(204).send(); } catch (e) { next(e); } }
}

module.exports = GarantiasController;
