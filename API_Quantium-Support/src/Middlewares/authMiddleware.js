const jwt = require('jsonwebtoken');
const { AppError } = require('../Errors/AppError');

const authMiddleware = (req, res, next) => {
  try {
    // Obtener el token del encabezado de autorización
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('Token no proporcionado.', 401);
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Adjuntar la información del usuario al objeto de solicitud
    req.user = decoded;
    next();
  } catch (error) {
    next(new AppError('No autorizado.', 401));
  }
};

module.exports = authMiddleware;