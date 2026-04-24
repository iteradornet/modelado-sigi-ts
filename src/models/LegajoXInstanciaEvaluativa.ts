import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import sequelize from "../config/database/conexion.js";

class LegajoXInstanciaEvaluativa extends Model<InferAttributes<LegajoXInstanciaEvaluativa>, InferCreationAttributes<LegajoXInstanciaEvaluativa>> {
  declare id: CreationOptional<number>;
  declare idInstanciaEvaluativa: number;
  declare idLegajo: number;
  declare nota: number;
  declare fechaRegistro: string;
  declare idAdministrativo: number;
}

LegajoXInstanciaEvaluativa.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    idInstanciaEvaluativa: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_instancia_evaluativa",
      references: {
        model: "instancias_evaluativas",
        key: "id"
      }
    },
    idLegajo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_legajo",
      references: {
        model: "legajos",
        key: "id"
      }
    },
    nota: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    fechaRegistro: {
      type: DataTypes.DATEONLY,
      allowNull: false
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
    tableName: "legajos_x_instancias_evaluativas",
    timestamps: true,
  }
)

export default LegajoXInstanciaEvaluativa;