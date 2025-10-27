const Sequelize = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  return Auditoria.init(sequelize, DataTypes);
}

class Auditoria extends Sequelize.Model {
  static init(sequelize, DataTypes) {
  return super.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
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
    accion: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    tablaAfectada: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'tabla_afectada'
    },
    idRegistroAfectado: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: 'id_registro_afectado'
    },
    datosAnteriores: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'datos_anteriores'
    },
    datosNuevos: {
      type: DataTypes.TEXT,
      allowNull: true,
      field: 'datos_nuevos'
    },
    fecha: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: Sequelize.Sequelize.literal('CURRENT_TIMESTAMP')
    }
  }, {
    sequelize,
    tableName: 'auditoria',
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
