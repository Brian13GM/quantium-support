const DataTypes = require("sequelize").DataTypes;
const _AdjuntosIncidencias = require("./adjuntosIncidencias");
const _Encuestas = require("./encuestas");
const _Garantias = require("./garantias");
const _Incidencias = require("./incidencias");
const _Roles = require("./roles");
const _SeguimientoIncidencias = require("./seguimientoIncidencias");
const _Sesiones = require("./sesiones");
const _Usuarios = require("./usuarios");

function initModels(sequelize) {
  const AdjuntosIncidencias = _AdjuntosIncidencias(sequelize, DataTypes);
  const Encuestas = _Encuestas(sequelize, DataTypes);
  const Garantias = _Garantias(sequelize, DataTypes);
  const Incidencias = _Incidencias(sequelize, DataTypes);
  const Roles = _Roles(sequelize, DataTypes);
  const SeguimientoIncidencias = _SeguimientoIncidencias(sequelize, DataTypes);
  const Sesiones = _Sesiones(sequelize, DataTypes);
  const Usuarios = _Usuarios(sequelize, DataTypes);

  AdjuntosIncidencias.belongsTo(Incidencias, { as: "incidencium", foreignKey: "incidenciaId"});
  Incidencias.hasMany(AdjuntosIncidencias, { as: "adjuntosIncidencia", foreignKey: "incidenciaId"});
  Encuestas.belongsTo(Incidencias, { as: "incidencium", foreignKey: "incidenciaId"});
  Incidencias.hasMany(Encuestas, { as: "encuesta", foreignKey: "incidenciaId"});
  SeguimientoIncidencias.belongsTo(Incidencias, { as: "incidencium", foreignKey: "incidenciaId"});
  Incidencias.hasMany(SeguimientoIncidencias, { as: "seguimientoIncidencia", foreignKey: "incidenciaId"});
  Usuarios.belongsTo(Roles, { as: "rol", foreignKey: "rolId"});
  Roles.hasMany(Usuarios, { as: "usuarios", foreignKey: "rolId"});
  Encuestas.belongsTo(Usuarios, { as: "usuario", foreignKey: "usuarioId"});
  Usuarios.hasMany(Encuestas, { as: "encuesta", foreignKey: "usuarioId"});
  Garantias.belongsTo(Usuarios, { as: "usuario", foreignKey: "usuarioId"});
  Usuarios.hasMany(Garantias, { as: "garantia", foreignKey: "usuarioId"});
  Incidencias.belongsTo(Usuarios, { as: "usuario", foreignKey: "usuarioId"});
  Usuarios.hasMany(Incidencias, { as: "incidencia", foreignKey: "usuarioId"});
  Incidencias.belongsTo(Usuarios, { as: "tecnicoAsignado", foreignKey: "tecnicoAsignadoId"});
  Usuarios.hasMany(Incidencias, { as: "tecnicoAsignadoIncidencia", foreignKey: "tecnicoAsignadoId"});
  Incidencias.belongsTo(Usuarios, { as: "supervisor", foreignKey: "supervisorId"});
  Usuarios.hasMany(Incidencias, { as: "supervisorIncidencia", foreignKey: "supervisorId"});
  SeguimientoIncidencias.belongsTo(Usuarios, { as: "usuario", foreignKey: "usuarioId"});
  Usuarios.hasMany(SeguimientoIncidencias, { as: "seguimientoIncidencia", foreignKey: "usuarioId"});
  Sesiones.belongsTo(Usuarios, { as: "usuario", foreignKey: "usuarioId"});
  Usuarios.hasMany(Sesiones, { as: "sesiones", foreignKey: "usuarioId"});

  return {
    AdjuntosIncidencias,
    Encuestas,
    Garantias,
    Incidencias,
    Roles,
    SeguimientoIncidencias,
    Sesiones,
    Usuarios,
  };
}
module.exports = initModels;
module.exports.initModels = initModels;
module.exports.default = initModels;
