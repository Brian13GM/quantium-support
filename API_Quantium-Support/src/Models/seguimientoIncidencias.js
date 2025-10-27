const Sequelize = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  return SeguimientoIncidencias.init(sequelize, DataTypes);
}

class SeguimientoIncidencias extends Sequelize.Model {
  static init(sequelize, DataTypes) {
  return super.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    incidenciaId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'incidencias',
        key: 'id'
      },
      field: 'incidencia_id'
    },
    usuarioId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'usuarios',
        key: 'id'
      },
      field: 'usuario_id'
    },
    comentario: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    fecha: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: Sequelize.Sequelize.literal('CURRENT_TIMESTAMP')
    }
  }, {
    sequelize,
    tableName: 'seguimiento_incidencias',
    timestamps: false,
    indexes: [
      {
        name: "PRIMARY",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "id" },
        ]
      },
      {
        name: "incidencia_id",
        using: "BTREE",
        fields: [
          { name: "incidencia_id" },
        ]
      },
      {
        name: "usuario_id",
        using: "BTREE",
        fields: [
          { name: "usuario_id" },
        ]
      },
    ]
  });
  }
}
