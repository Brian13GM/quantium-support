const argon2 = require('argon2');
const logger = require('./logger');

/**
 * Genera un hash seguro para una contraseña.
 * @param {string} password - La contraseña en texto plano.
 * @returns {Promise<string>} - El hash generado.
 */
const hashPassword = async (password) => {
  try {
    return await argon2.hash(password);
  } catch (error) {
    logger.error(`Error al generar el hash de la contraseña: ${error.message}`);
    throw new Error('No se pudo generar el hash de la contraseña.');
  }
};


const verifyPassword = async (password, hashedPassword) => {
  try {
    return await argon2.verify(hashedPassword, password);
  } catch (error) {
    logger.error(`Error al verificar la contraseña: ${error.message}`);
    throw new Error('No se pudo verificar la contraseña.');
  }
};

module.exports = { hashPassword, verifyPassword };