import { DataType, Model, InferAttributes, InferCreationAttributes, CreationOptional, DataTypes } from "sequelize";
import sequelize from "../config/database/conexion.js";

class Division extends Model<InferAttributes<Division>, InferCreationAttributes<Division>> {
  declare id: CreationOptional<number>;
  declare idDocente: number;
  declare idCurso: number;
  declare idAdministrativo: number;
}

Division.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    idDocente: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_docente",
      references: {
        model: "docentes",
        key: "id"
      }
    },
    idCurso: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_curso",
      references: {
        model: "cursos",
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
    tableName: "division",
    timestamps: true,
  }
)

export default Division;