const swaggerAutogen = require('swagger-autogen')();
const fs = require('fs');
const path = require('path');

const doc = {
  openapi: '3.0.0',
  info: {
    title: 'API Quantium Support',
    description: 'Documentación generada automáticamente',
    version: '1.0.0',
  },
  servers: [
    {
      url: 'http://localhost:3000',
    },
  ],
  components: {
    securitySchemes: {
      bearerAuth: {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
      },
    },
  },
  security: [
    {
      bearerAuth: [],
    },
  ],
  paths: {},
};

const outputFile = path.resolve(__dirname, '../swagger-output.json');
const endpointsConfigDir = path.resolve(__dirname, '../endpoints');

// Leer todos los archivos JSON de la carpeta endpoints y combinarlos
const loadEndpointsConfig = () => {
  const combinedPaths = {};
  if (fs.existsSync(endpointsConfigDir)) {
    const files = fs.readdirSync(endpointsConfigDir).filter(file => file.endsWith('.json'));
    for (const file of files) {
      const rawData = fs.readFileSync(path.join(endpointsConfigDir, file));
      const endpointConfig = JSON.parse(rawData);

      // Combinar los paths de cada archivo en el objeto principal
      if (endpointConfig.paths) {
        Object.assign(combinedPaths, endpointConfig.paths);
      }
    }
  }
  return combinedPaths;
};

doc.paths = loadEndpointsConfig();

// Escribir manualmente el archivo JSON generado
fs.writeFileSync(outputFile, JSON.stringify(doc, null, 2), 'utf-8');
console.log('Swagger documentation written to file successfully:', outputFile);