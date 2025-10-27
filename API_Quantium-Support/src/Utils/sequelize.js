const { Sequelize, DataTypes } = require('sequelize');
const initModels = require('../Models/init-models');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'mysql',
    logging: false,
  }
);

const models = initModels(sequelize);

module.exports = { sequelize, models };