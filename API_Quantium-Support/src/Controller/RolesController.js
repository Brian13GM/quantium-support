const RolesService = require('../Services/RolesService');

class RolesController {
  static async getAll(req, res, next) { try { res.json(await RolesService.getAll()); } catch (e) { next(e); } }
  static async getById(req, res, next) { try { res.json(await RolesService.getById(req.params.id)); } catch (e) { next(e); } }
  static async create(req, res, next) { try { res.status(201).json(await RolesService.create(req.body)); } catch (e) { next(e); } }
  static async update(req, res, next) { try { res.json(await RolesService.update(req.params.id, req.body)); } catch (e) { next(e); } }
  static async delete(req, res, next) { try { await RolesService.delete(req.params.id); res.status(204).send(); } catch (e) { next(e); } }
}

module.exports = RolesController;
