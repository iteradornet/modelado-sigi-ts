import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import sequelize from "../config/database/conexion.js";

class TurnoExamen extends Model<InferAttributes<TurnoExamen>, InferCreationAttributes<TurnoExamen>> {
  declare id: CreationOptional<number>;
  declare descripcion: string;
  declare fechaDesde: Date;
  declare fechaHasta: Date;
  declare idCicloLectivo: number;
  declare idAdministrativo: number;
}

TurnoExamen.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    descripcion: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: { notEmpty: { msg: "La descripción es obligatoria" } },
    },
    fechaDesde: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: "fecha_desde",
    },
    fechaHasta: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: "fecha_hasta",
    },
    idCicloLectivo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_ciclo_lectivo",
      references: { model: "ciclos_lectivos", key: "id" },
    },
    idAdministrativo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_administrativo",
      references: { model: "administrativos", key: "id" },
    },
  },
  {
    sequelize,
    tableName: "turnos_examen",
    timestamps: true,
  }
);

export default TurnoExamen;