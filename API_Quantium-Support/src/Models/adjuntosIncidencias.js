const Sequelize = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  return AdjuntosIncidencias.init(sequelize, DataTypes);
}

class AdjuntosIncidencias extends Sequelize.Model {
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
    nombreArchivo: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'nombre_archivo'
    },
    rutaArchivo: {
      type: DataTypes.STRING(255),
      allowNull: false,
      field: 'ruta_archivo'
    },
    tipoArchivo: {
      type: DataTypes.STRING(50),
      allowNull: true,
      field: 'tipo_archivo'
    },
    fechaSubida: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: Sequelize.Sequelize.literal('CURRENT_TIMESTAMP'),
      field: 'fecha_subida'
    }
  }, {
    sequelize,
    tableName: 'adjuntos_incidencias',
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
    ]
  });
  }
}
