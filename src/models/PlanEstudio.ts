import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import sequelize from "../config/database/conexion.js";

class PlanEstudio extends Model<InferAttributes<PlanEstudio>, InferCreationAttributes<PlanEstudio>> {
  declare id: CreationOptional<number>;
  declare version: string;
  declare fechaDeAprobacion: string;
  declare fechaDeCierre: string;
  declare duracionEnAnios: number;
  declare estado: string | null;
  declare idCarrera: number;
  declare idAdministrativo: number;
}

PlanEstudio.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    version: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    fechaDeAprobacion: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: "fecha_de_aprobacion",
    },
    fechaDeCierre: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: "fecha_de_cierre",
    },
    duracionEnAnios: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "duracion_en_anios",
    },
    estado: {
      type: DataTypes.STRING, // o ENUM si se definen valores
      allowNull: true,
    },
    idCarrera: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: {
        model: "carreras",
        key: "id",
      },
    },
    idAdministrativo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_administrativo",
      references: {
        model: "administrativos",
        key: "id"
      }
    }
  },
  {
    sequelize,
    tableName: "planes_estudios",
    timestamps: true,
  }
);

export default PlanEstudio;