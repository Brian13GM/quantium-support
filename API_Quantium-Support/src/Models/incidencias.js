const Sequelize = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  return Incidencias.init(sequelize, DataTypes);
}

class Incidencias extends Sequelize.Model {
  static init(sequelize, DataTypes) {
  return super.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    titulo: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    descripcion: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    tipo: {
      type: DataTypes.ENUM('hardware','software','redes','mantenimiento'),
      allowNull: false
    },
    prioridad: {
      type: DataTypes.ENUM('critica','media','baja'),
      allowNull: true,
      defaultValue: "media"
    },
    estado: {
      type: DataTypes.ENUM('abierta','en_progreso','pendiente','resuelta','cerrada','reabierta'),
      allowNull: true,
      defaultValue: "abierta"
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
    tecnicoAsignadoId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'usuarios',
        key: 'id'
      },
      field: 'tecnico_asignado_id'
    },
    supervisorId: {
      type: DataTypes.INTEGER,
      allowNull: true,
      references: {
        model: 'usuarios',
        key: 'id'
      },
      field: 'supervisor_id'
    },
    fechaCreacion: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: Sequelize.Sequelize.literal('CURRENT_TIMESTAMP'),
      field: 'fecha_creacion'
    },
    fechaActualizacion: {
      type: DataTypes.DATE,
      allowNull: true,
      defaultValue: Sequelize.Sequelize.literal('CURRENT_TIMESTAMP'),
      field: 'fecha_actualizacion'
    },
    fechaResolucion: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'fecha_resolucion'
    }
  }, {
    sequelize,
    tableName: 'incidencias',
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
      {
        name: "tecnico_asignado_id",
        using: "BTREE",
        fields: [
          { name: "tecnico_asignado_id" },
        ]
      },
      {
        name: "supervisor_id",
        using: "BTREE",
        fields: [
          { name: "supervisor_id" },
        ]
      },
    ]
  });
  }
}
