// 1.19 DivisionXUnidadCurricular
import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import sequelize from "../config/database/conexion.js";

class DivisionXUnidadCurricular extends Model<InferAttributes<DivisionXUnidadCurricular>, InferCreationAttributes<DivisionXUnidadCurricular>> {
  declare id: CreationOptional<number>;
  declare idDivision: number;
  declare idUnidadCurricular: number;
  declare idAdministrativo: number;
}

DivisionXUnidadCurricular.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    idDivision: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_division",
      references: { model: "divisiones", key: "id" },
    },
    idUnidadCurricular: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_unidad_curricular",
      references: { model: "unidades_curriculares", key: "id" },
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
    tableName: "divisiones_x_unidad_curricular",
    timestamps: true,
  }
);

export default DivisionXUnidadCurricular;