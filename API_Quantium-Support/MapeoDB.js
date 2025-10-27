// Mapeodb.js
require('dotenv').config(); // Cargar variables del archivo .env
const SequelizeAuto = require('sequelize-auto');

const auto = new SequelizeAuto(
  process.env.DB_NAME,        // Nombre de la base de datos
  process.env.DB_USER,        // Usuario
  process.env.DB_PASSWORD,    // Contraseña
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    port: 3306,
    directory: './src/Models', // Carpeta donde se guardarán los modelos
    additional: {
      timestamps: false
    },
    caseModel: 'p', // PascalCase en nombre de modelo
    caseFile: 'c',  // camelCase en nombre de archivo
    caseProp: 'c',  // camelCase en propiedades
    lang: 'es6'     // exportaciones modernas
  }
);

auto.run()
  .then(() => console.log('✅ Modelos generados correctamente en ./app/models'))
  .catch(err => console.error('❌ Error al generar modelos:', err));
