const SesionesService = require('../Services/SesionesService');

class SesionesController {
  static async getAll(req, res, next) { try { res.json(await SesionesService.getAll()); } catch (e) { next(e); } }
  static async getById(req, res, next) { try { res.json(await SesionesService.getById(req.params.id)); } catch (e) { next(e); } }
  static async create(req, res, next) { try { res.status(201).json(await SesionesService.create(req.body)); } catch (e) { next(e); } }
  static async update(req, res, next) { try { res.json(await SesionesService.update(req.params.id, req.body)); } catch (e) { next(e); } }
  static async delete(req, res, next) { try { await SesionesService.delete(req.params.id); res.status(204).send(); } catch (e) { next(e); } }
}

module.exports = SesionesController;
