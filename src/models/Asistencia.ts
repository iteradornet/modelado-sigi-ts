import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import sequelize from "../config/database/conexion.js";

class Asistencia extends Model<InferAttributes<Asistencia>, InferCreationAttributes<Asistencia>> {
  declare id: CreationOptional<number>;
  declare idDivisionXUnidadCurricular: number;
  declare fecha: Date;
  declare presente: boolean;
  declare idLegajo: number;
  declare idAdministrativo: number;
}

Asistencia.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    idDivisionXUnidadCurricular: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_division_x_unidad_curricular",
      references: { model: "divisiones_x_unidades_curriculares", key: "id" },
    },
    fecha: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    presente: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
    },
    idLegajo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_legajo",
      references: { model: "legajos", key: "id" },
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
    tableName: "asistencias",
    timestamps: false,
  }
);

export default Asistencia;
