const express = require('express');
const router = express.Router();
const { login, logout, refreshToken, resetPassword, requestPasswordReset } = require('../Controller/AuthController');
const TestController = require('../Controller/TestController');
const AuditoriaController = require('../Controller/AuditoriaController');
const AdjuntosIncidenciasController = require('../Controller/AdjuntosIncidenciasController');
const EncuestasController = require('../Controller/EncuestasController');
const GarantiasController = require('../Controller/GarantiasController');
const IncidenciasController = require('../Controller/IncidenciasController');
const RolesController = require('../Controller/RolesController');
const SesionesController = require('../Controller/SesionesController');
const UsuarioController = require('../Controller/UsuarioController');
const authMiddleware = require('../Middlewares/authMiddleware');
const roleAuth = require('../Middlewares/roleAuth.middleware');

// Nota: Swagger se sirve en app.js en '/api-docs' y ya está protegido con auth básica

// Rutas de autenticación (públicas)
router.post('/auth/login', login);
router.post('/auth/logout', logout);
router.post('/auth/refresh', refreshToken);
router.post('/auth/reset-password', resetPassword);
router.post('/auth/request-password-reset', requestPasswordReset);
router.post('/usuarios', UsuarioController.create);
// Registro de usuarios se gestiona vía endpoints de usuarios (protegidos)

// A partir de aquí, requiere JWT
router.use(authMiddleware);

// Eliminado: CRUD Clientes (consolidado en Usuarios)

// CRUD Auditoria
router.get('/auditorias', roleAuth(['admin', 'soporte']), AuditoriaController.getAll);
router.get('/auditorias/:id', roleAuth(['admin', 'soporte']), AuditoriaController.getById);
router.post('/auditorias', roleAuth(['admin']), AuditoriaController.create);
router.put('/auditorias/:id', roleAuth(['admin']), AuditoriaController.update);
router.delete('/auditorias/:id', roleAuth(['admin']), AuditoriaController.delete);

// CRUD Usuarios
router.get('/usuarios', roleAuth(['admin']), UsuarioController.getAll);
router.get('/usuarios/:id', roleAuth(['admin']), UsuarioController.getById);

router.put('/usuarios/:id', roleAuth(['admin']), UsuarioController.update);
router.delete('/usuarios/:id', roleAuth(['admin']), UsuarioController.delete);

router.get('/test', TestController.getTest);

// CRUD Adjuntos Incidencias
router.get('/adjuntos-incidencias', roleAuth(['admin', 'soporte']), AdjuntosIncidenciasController.getAll);
router.get('/adjuntos-incidencias/:id', roleAuth(['admin', 'soporte']), AdjuntosIncidenciasController.getById);
router.post('/adjuntos-incidencias', roleAuth(['admin', 'soporte']), AdjuntosIncidenciasController.create);
router.put('/adjuntos-incidencias/:id', roleAuth(['admin', 'soporte']), AdjuntosIncidenciasController.update);
router.delete('/adjuntos-incidencias/:id', roleAuth(['admin', 'soporte']), AdjuntosIncidenciasController.delete);

// CRUD Encuestas
router.get('/encuestas', roleAuth(['admin', 'soporte']), EncuestasController.getAll);
router.get('/encuestas/:id', roleAuth(['admin', 'soporte']), EncuestasController.getById);
router.post('/encuestas', roleAuth(['admin', 'soporte']), EncuestasController.create);
router.put('/encuestas/:id', roleAuth(['admin', 'soporte']), EncuestasController.update);
router.delete('/encuestas/:id', roleAuth(['admin', 'soporte']), EncuestasController.delete);

// CRUD Garantias
router.get('/garantias', roleAuth(['admin', 'soporte']), GarantiasController.getAll);
router.get('/garantias/:id', roleAuth(['admin', 'soporte']), GarantiasController.getById);
router.post('/garantias', roleAuth(['admin']), GarantiasController.create);
router.put('/garantias/:id', roleAuth(['admin']), GarantiasController.update);
router.delete('/garantias/:id', roleAuth(['admin']), GarantiasController.delete);

// CRUD Incidencias
router.get('/incidencias', roleAuth(['admin', 'soporte']), IncidenciasController.getAll);
router.get('/incidencias/:id', roleAuth(['admin', 'soporte']), IncidenciasController.getById);
router.post('/incidencias', roleAuth(['admin', 'soporte']), IncidenciasController.create);
router.put('/incidencias/:id', roleAuth(['admin', 'soporte']), IncidenciasController.update);
router.delete('/incidencias/:id', roleAuth(['admin', 'soporte']), IncidenciasController.delete);

// CRUD Roles (solo admin)
router.get('/roles', roleAuth(['admin']), RolesController.getAll);
router.get('/roles/:id', roleAuth(['admin']), RolesController.getById);
router.post('/roles', roleAuth(['admin']), RolesController.create);
router.put('/roles/:id', roleAuth(['admin']), RolesController.update);
router.delete('/roles/:id', roleAuth(['admin']), RolesController.delete);

// CRUD Sesiones (solo admin)
router.get('/sesiones', roleAuth(['admin']), SesionesController.getAll);
router.get('/sesiones/:id', roleAuth(['admin']), SesionesController.getById);
router.post('/sesiones', roleAuth(['admin']), SesionesController.create);
router.put('/sesiones/:id', roleAuth(['admin']), SesionesController.update);
router.delete('/sesiones/:id', roleAuth(['admin']), SesionesController.delete);

module.exports = router;
