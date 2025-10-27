const app = require('./app');
const { logger } = require('./src/Utils/logger');

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
	logger.info(`Servidor escuchando en puerto http://localhost:${PORT}`);
	logger.info(` http://localhost:${PORT}/api-docs`);
});
