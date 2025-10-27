const Sequelize = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  return Usuarios.init(sequelize, DataTypes);
}

class Usuarios extends Sequelize.Model {
  static init(sequelize, DataTypes) {
  return super.init({
    id: {
      autoIncrement: true,
      type: DataTypes.INTEGER,
      allowNull: false,
      primaryKey: true
    },
    nombre: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    apellidos: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    cedula: {
      type: DataTypes.STRING(20),
      allowNull: false,
      unique: "cedula"
    },
    telefono: {
      type: DataTypes.STRING(20),
      allowNull: false
    },
    email: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: "email"
    },
    password: {
      type: DataTypes.STRING(255),
      allowNull: false
    },
    rolId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: 'roles',
        key: 'id'
      },
      field: 'rol_id'
    },
    tipo: {
      type: DataTypes.ENUM('individual','empresa'),
      allowNull: true,
      defaultValue: "individual"
    },
    direccion: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    ciudad: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    provincia: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    codigoPostal: {
      type: DataTypes.STRING(10),
      allowNull: true,
      field: 'codigo_postal'
    },
    foto: {
      type: DataTypes.STRING(255),
      allowNull: true
    },
    estado: {
      type: DataTypes.ENUM('activo','inactivo'),
      allowNull: true,
      defaultValue: "activo"
    },
    departamento: {
      type: DataTypes.STRING(50),
      allowNull: true
    },
    fechaIngreso: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: 'fecha_ingreso'
    },
    idEmpleado: {
      type: DataTypes.STRING(20),
      allowNull: true,
      field: 'id_empleado'
    },
    accessToken: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: 'access_token'
    },
    accessTokenExpiracion: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'access_token_expiracion'
    },
    refreshToken: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: 'refresh_token'
    },
    refreshTokenExpiracion: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'refresh_token_expiracion'
    },
    resetToken: {
      type: DataTypes.STRING(255),
      allowNull: true,
      field: 'reset_token'
    },
    resetTokenExpiracion: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'reset_token_expiracion'
    },
    resetTokenUsado: {
      type: DataTypes.BOOLEAN,
      allowNull: true,
      defaultValue: 0,
      field: 'reset_token_usado'
    },
    ultimoCambioPassword: {
      type: DataTypes.DATE,
      allowNull: true,
      field: 'ultimo_cambio_password'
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
    }
  }, {
    sequelize,
    tableName: 'usuarios',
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
        name: "cedula",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "cedula" },
        ]
      },
      {
        name: "email",
        unique: true,
        using: "BTREE",
        fields: [
          { name: "email" },
        ]
      },
      {
        name: "fk_usuarios_roles",
        using: "BTREE",
        fields: [
          { name: "rol_id" },
        ]
      },
    ]
  });
  }
}
