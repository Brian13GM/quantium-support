const { AppError } = require('../Errors/AppError');

// Middleware para proteger rutas según el rol del usuario
const roleAuth = (requiredRoles) => {
  return (req, res, next) => {
    try {
      const userRole = req.user.role; // Suponiendo que el rol del usuario está en req.user

      if (!requiredRoles.includes(userRole)) {
        throw new AppError('No tienes permiso para acceder a esta ruta.', 403);
      }

      next();
    } catch (error) {
      next(error);
    }
  };
};

module.exports = roleAuth;