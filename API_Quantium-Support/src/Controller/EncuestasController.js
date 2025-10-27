const EncuestasService = require('../Services/EncuestasService');

class EncuestasController {
  static async getAll(req, res, next) { try { res.json(await EncuestasService.getAll()); } catch (e) { next(e); } }
  static async getById(req, res, next) { try { res.json(await EncuestasService.getById(req.params.id)); } catch (e) { next(e); } }
  static async create(req, res, next) { try { res.status(201).json(await EncuestasService.create(req.body)); } catch (e) { next(e); } }
  static async update(req, res, next) { try { res.json(await EncuestasService.update(req.params.id, req.body)); } catch (e) { next(e); } }
  static async delete(req, res, next) { try { await EncuestasService.delete(req.params.id); res.status(204).send(); } catch (e) { next(e); } }
}

module.exports = EncuestasController;
