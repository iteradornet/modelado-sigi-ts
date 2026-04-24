import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import sequelize from "../config/database/conexion.js";

class InscripcionCarrera extends Model<InferAttributes<InscripcionCarrera>, InferCreationAttributes<InscripcionCarrera>> {
  declare id: CreationOptional<number>;
  declare cupo: number | null;
  declare fechaDesde: string | null;
  declare fechaHasta: string | null;
  declare idPlanEstudio: number;
  declare idAdministrativo: number;
}

InscripcionCarrera.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    cupo: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    fechaDesde: {
      type: DataTypes.DATEONLY,
      field: "fecha_desde",
    },
    fechaHasta: {
      type: DataTypes.DATEONLY,
      field: "fecha_hasta",
    },
    idPlanEstudio: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_plan_estudio",
      references: {
        model: "planes_estudios",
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
    tableName: "inscripciones_carreras",
    timestamps: true,
  }
);

export default InscripcionCarrera;