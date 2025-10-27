const jwt = require('jsonwebtoken');
const { AppError } = require('../Errors/AppError');
const logger = require('../Utils/logger').logger;
const { generateTokens, invalidateRefreshToken } = require('../Services/AuthService');
const { generateAccessToken, generateRefreshToken, verifyRefreshToken } = require('../Utils/jwtUtils');
const UserService = require('../Services/UsuarioService');
const { validateUser, findUserByEmail, saveResetToken, findUserByResetToken, updatePassword } = require('../Services/AuthService');
const nodemailer = require('nodemailer');
const crypto = require('crypto');
const { generateResetTokenAndLink } = require('../Services/AuthService');
const { hashPassword } = require('../Utils/passwordUtils');
const AuthService = require('../Services/AuthService');

const SECRET_KEY = process.env.JWT_SECRET || 'mi_secreto_jwt';
const REFRESH_SECRET_KEY = process.env.JWT_REFRESH_SECRET || 'mi_secreto_refresh';
const TOKEN_EXPIRATION = '15m';
const REFRESH_EXPIRATION = '7d';

// Almacén temporal para los refreshTokens activos
const activeRefreshTokens = [];

// Configuración del servicio de correo
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Controlador para el login
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      throw new AppError('Correo y contraseña son requeridos.', 400);
    }

    // Validar las credenciales del usuario
    const user = await validateUser(email, password);
    if (!user) {
      return res.status(401).json({ message: 'Credenciales inválidas.' });
    }

    const tokens = generateTokens(user);
    res.status(200).json(tokens);
  } catch (error) {
    logger.error('Error en el endpoint de login:', error);
    next(error);
  }
};

// Controlador para el logout
const logout = (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      throw new AppError('Refresh token es requerido para cerrar sesión.', 400);
    }

    invalidateRefreshToken(refreshToken);
    res.status(200).json({ message: 'Sesión cerrada exitosamente.' });
  } catch (error) {
    logger.error(`Error en logout: ${error.message}`);
    next(error);
  }
};

// Controlador para renovar el token
const refreshToken = (req, res, next) => {
  try {
    const { refreshToken } = req.body;

    if (!refreshToken) {
      throw new AppError('Refresh token es requerido.', 400);
    }

    const user = verifyRefreshToken(refreshToken);
    // Preservar claims importantes (sub/id/email/username/role) en el nuevo access token
    const payload = {
      sub: user.sub || user.id,
      id: user.id || user.sub,
      email: user.email,
      username: user.username,
      role: user.role,
    };
    const newAccessToken = generateAccessToken(payload);

    res.json({ accessToken: newAccessToken });
  } catch (error) {
    logger.error(`Error en refreshToken: ${error.message}`);
    next(error);
  }
};

// Solicitar restablecimiento de contraseña
const requestPasswordReset = async (req, res, next) => {
  try {
    const { email } = req.body;

    if (!email) {
      throw new AppError('El correo es requerido.', 400);
    }

    const result = await generateResetTokenAndLink(email);
    res.status(200).json(result);
  } catch (error) {
    logger.error(`Error en requestPasswordReset: ${error.message}`);
    next(error);
  }
};

// Controlador para restablecer contraseña
const resetPassword = async (req, res, next) => {
  try {
    const { token, newPassword } = req.body;

    if (!token || !newPassword) {
      throw new AppError('El token y la nueva contraseña son requeridos.', 400);
    }

    await AuthService.resetPassword(token, newPassword);
    res.status(200).json({ message: 'Contraseña actualizada exitosamente.' });
  } catch (error) {
    logger.error(`Error en resetPassword: ${error.message}`);
    next(error);
  }
};

module.exports = { login, logout, refreshToken, resetPassword, requestPasswordReset };