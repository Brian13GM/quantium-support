const Sequelize = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  return Sesiones.init(sequelize, DataTypes);
}

class Sesiones extends Sequelize.Model {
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
    token: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    fechaExpiracion: {
      type: DataTypes.DATE,
      allowNull: false,
      field: 'fecha_expiracion'
    },
    fechaCreacion: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: Sequelize.Sequelize.literal('CURRENT_TIMESTAMP'),
      field: 'fecha_creacion'
    }
  }, {
    sequelize,
    tableName: 'sesiones',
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
