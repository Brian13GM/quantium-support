// Middleware de autenticación básica para proteger Swagger
module.exports = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith('Basic ')) {
    res.set('WWW-Authenticate', 'Basic realm="Swagger"');
    return res.status(401).send('Autenticación requerida');
  }

  // Usuario y contraseña en base64
  const base64 = auth.split(' ')[1];
  const [user, pass] = Buffer.from(base64, 'base64').toString().split(':');

  // Cambia estos valores por los que desees
  const USER = process.env.SWAGGER_USER || 'admin';
  const PASS = process.env.SWAGGER_PASS || 'admin123';

  if (user === USER && pass === PASS) {
    return next();
  }

  res.set('WWW-Authenticate', 'Basic realm="Swagger"');
  return res.status(401).send('Credenciales incorrectas');
};