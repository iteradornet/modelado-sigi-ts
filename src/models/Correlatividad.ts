import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import sequelize from "../config/database/conexion.js";

class Correlatividad extends Model<InferAttributes<Correlatividad>, InferCreationAttributes<Correlatividad>> {
  declare id: CreationOptional<number>;
  declare idUnidadCurricular: number;
  declare idUnidadUnidadCurricularCorrelativa: number;
  declare idAdministrativo: number;
}

Correlatividad.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    idUnidadCurricular: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_unidad_curricular",
      references: {
        model: "unidad_curricular",
        key: "id"
      }
    },
    idUnidadUnidadCurricularCorrelativa: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_unidad_curricular_correlativa",
      references: {
        model: "unidad_curricular",
        key: "id"
      }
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
    tableName: "correlatividades",
    timestamps: true,
  }
)

export default Correlatividad;