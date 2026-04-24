//realizar cambios en los atributos según lo dicho el profe
//pensando en lo simple: que el administrador es solo el que manda las notificaciones

import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import sequelize from "../config/database/conexion.js";



class Notificacion extends Model<InferAttributes<Notificacion>, InferCreationAttributes<Notificacion>> {
  declare id: CreationOptional<number>;
  declare idEstudiante: number;
  declare titulo: string;
  declare mensaje: string;
  declare tipo: "ACADEMICA" | "PAGO" | "ADMINISTRATIVA" | "EXAMEN";
  declare leida: boolean;
  declare idDocente: number | null;
  declare idAdministrativo: number | null;
}

Notificacion.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    idEstudiante: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_estudiante",
      references: { model: "estudiantes", key: "id" },
    },
    titulo: {
      type: DataTypes.STRING(150),
      allowNull: false,
    },
    mensaje: {
      type: DataTypes.TEXT,
      allowNull: false,
    },
    tipo: {
      type: DataTypes.ENUM("ACADEMICA", "PAGO", "ADMINISTRATIVA", "EXAMEN"),
      allowNull: false,
    },
    leida: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    idDocente: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "id_docente",
      references: { model: "docentes", key: "id" },
    },
    idAdministrativo: {
      type: DataTypes.INTEGER,
      allowNull: true,
      field: "id_administrativo",
      references: { model: "administrativos", key: "id" },
    },
  },
  {
    sequelize,
    tableName: "notificaciones",
    timestamps: true,
  }
);

export default Notificacion;