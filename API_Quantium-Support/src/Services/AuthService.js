const jwt = require('jsonwebtoken');
const { AppError } = require('../Errors/AppError');
const { models } = require('../Utils/sequelize');
const { hashPassword, verifyPassword } = require('../Utils/passwordUtils');
const crypto = require('crypto');

const SECRET_KEY = process.env.JWT_SECRET || 'default_secret_key'; // Valor predeterminado para evitar errores
const REFRESH_SECRET_KEY = process.env.JWT_REFRESH_SECRET || 'default_refresh_secret_key';
const TOKEN_EXPIRATION = process.env.JWT_EXPIRES_IN || '15m';
const REFRESH_EXPIRATION = process.env.JWT_REFRESH_EXPIRES_IN || '7d';

// Almacén temporal para los refreshTokens activos
const activeRefreshTokens = [];

// Generar tokens con rol incluido (admin | soporte | cliente)
// Acepta un objeto usuario de Sequelize con 'id', 'email' y la asociación 'rol' (nombre)
const generateTokens = (user) => {
  // Soportar firmas anteriores por compatibilidad
  if (typeof user === 'string') {
    // Llamadas antiguas: generateTokens(username, role)
    const username = arguments[0];
    const role = arguments[1];
    const legacyPayload = { username, role };
    const accessToken = jwt.sign(legacyPayload, SECRET_KEY, { expiresIn: TOKEN_EXPIRATION });
    const refreshToken = jwt.sign(legacyPayload, REFRESH_SECRET_KEY, { expiresIn: REFRESH_EXPIRATION });
    activeRefreshTokens.push(refreshToken);
    return { accessToken, refreshToken };
  }

  const roleName = user?.rol?.nombre || user?.role || 'cliente';
  const username = user?.email || user?.username || `user_${user?.id}`;
  const payload = {
    sub: user?.id,      // estándar JWT para subject (ID del usuario)
    id: user?.id,       // alias conveniente para acceder como req.user.id
    email: user?.email,
    username,
    role: roleName,     // admin | soporte | cliente
  };

  const accessToken = jwt.sign(payload, SECRET_KEY, { expiresIn: TOKEN_EXPIRATION });
  const refreshToken = jwt.sign(payload, REFRESH_SECRET_KEY, { expiresIn: REFRESH_EXPIRATION });

  // Almacenar el refreshToken en la lista activa
  activeRefreshTokens.push(refreshToken);

  return { accessToken, refreshToken };
};

// Invalidar un refreshToken
const invalidateRefreshToken = (refreshToken) => {
  const index = activeRefreshTokens.indexOf(refreshToken);
  if (index === -1) {
    throw new AppError('Refresh token inválido o ya ha sido cerrado.', 403);
  }

  // Eliminar el refreshToken de la lista activa
  activeRefreshTokens.splice(index, 1);
};

// Validar las credenciales del usuario
const validateUser = async (email, password) => {
  try {
    const user = await models.Usuarios.findOne({
      where: { email },
      include: [{ model: models.Roles, as: 'rol', attributes: ['nombre'] }],
    });
    if (!user) {
      return null;
    }

    const isPasswordValid = await verifyPassword(password, user.password);
    if (!isPasswordValid) {
      return null;
    }

    return user;
  } catch (error) {
    throw new AppError('Error al validar las credenciales.', 500);
  }
};

// Buscar usuario por correo electrónico
const findUserByEmail = async (email) => {
  try {
    const user = await models.Usuarios.findOne({ where: { email } });
    return user;
  } catch (error) {
    throw new AppError('Error al buscar el usuario por correo.', 500);
  }
};

// Guardar el token de restablecimiento de contraseña
const saveResetToken = async (userId, resetToken) => {
  try {
    await models.Usuarios.update({ resetToken }, { where: { id: userId } });
  } catch (error) {
    throw new AppError('Error al guardar el token de restablecimiento.', 500);
  }
};

// Buscar usuario por token de restablecimiento
const findUserByResetToken = async (resetToken) => {
  try {
    const user = await models.Usuarios.findOne({ where: { resetToken } });
    return user;
  } catch (error) {
    throw new AppError('Error al buscar el usuario por token.', 500);
  }
};

// Actualizar la contraseña del usuario
const updatePassword = async (userId, newPassword) => {
  try {
    await models.Usuarios.update({ password: newPassword }, { where: { id: userId } });
  } catch (error) {
    throw new AppError('Error al actualizar la contraseña.', 500);
  }
};

// Generar un token de restablecimiento y enlace
const generateResetTokenAndLink = async (email) => {
  try {
    const user = await findUserByEmail(email);
    if (!user) {
      throw new AppError('Usuario no encontrado.', 404);
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    //const resetLink = `${process.env.FRONTEND_URL}/reset-password?token=${resetToken}`;
    const resetLink = resetToken;

    // Guardar el token en la base de datos
    await saveResetToken(user.id, resetToken);

    return { resetToken, resetLink };
  } catch (error) {
    throw new AppError('Error al generar el token de restablecimiento.', 500);
  }
};

// Corregir el método resetPassword para evitar doble hash
const resetPassword = async (token, newPassword) => {
  try {
    const user = await findUserByResetToken(token);
    if (!user) {
      throw new AppError('Token inválido o usuario no encontrado.', 404);
    }

    const hashedPassword = await hashPassword(newPassword);
    await updatePassword(user.id, hashedPassword);

    // Limpia el resetToken para evitar reutilización
    await models.Usuarios.update({ resetToken: null }, { where: { id: user.id } });
  } catch (error) {
    throw new AppError(`Error al restablecer la contraseña: ${error.message}`, 500);
  }
};

module.exports = { resetPassword, generateTokens, invalidateRefreshToken, validateUser, findUserByEmail, saveResetToken, findUserByResetToken, updatePassword, generateResetTokenAndLink };