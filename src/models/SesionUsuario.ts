import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import sequelize from "../config/database/conexion.js";

class SesionUsuario extends Model<InferAttributes<SesionUsuario>, InferCreationAttributes<SesionUsuario>> {
  declare id: CreationOptional<number>;
  declare idUsuario: number;
  declare fechaInicioSesion: CreationOptional<Date>;
  declare fechaCierreSesion: Date | null;
  declare intentoFallido: number;
  declare bloqueado: boolean;
  declare idAdministrativo: number | null;
  declare idDocente: number | null;
}

SesionUsuario.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    idUsuario: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_usuario",
      references: { model: "usuarios", key: "id" },
    },
    fechaInicioSesion: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: "fecha_inicio_sesion",
    },
    fechaCierreSesion: {
      type: DataTypes.DATE,
      allowNull: true,
      field: "fecha_cierre_sesion",
    },
    intentoFallido: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      field: "intento_fallido",
    },
    bloqueado: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    idAdministrativo: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "id_administrativo",
      references: { model: "administrativos", key: "id" },
    },
    idDocente: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "id_docente",
      references: { model: "docentes", key: "id" },
    },
  },
  {
    sequelize,
    tableName: "sesiones_usuario",
    timestamps: false,
  }
);

export default SesionUsuario;