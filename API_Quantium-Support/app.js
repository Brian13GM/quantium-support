const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// Logger
const { httpLogger } = require('./src/Utils/logger');
app.use(httpLogger);

// Importar rutas
const routes = require('./src/Routes');
app.use('/api', routes);

// Swagger Autogen
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('./src/swagger/swagger-output.json');
const swaggerAuth = require('./src/Middlewares/swaggerAuth.middleware');
// Opciones de Swagger UI (persistir autorización entre recargas)
const swaggerUiOptions = {
	explorer: true,
	swaggerOptions: {
		persistAuthorization: true,
	},
};
// Proteger Swagger UI con autenticación básica
app.use('/api-docs', swaggerAuth, swaggerUi.serve, swaggerUi.setup(swaggerDocument, swaggerUiOptions));

// Middleware de errores
const errorMiddleware = require('./src/Middlewares/errorMiddleware');
app.use(errorMiddleware);

module.exports = app;
