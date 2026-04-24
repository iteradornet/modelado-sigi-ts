import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import sequelize from "../config/database/conexion.js";

class EstudianteXUnidadCurricular extends Model<InferAttributes<EstudianteXUnidadCurricular>, InferCreationAttributes<EstudianteXUnidadCurricular>> {
  declare id: CreationOptional<number>;
  declare idDivisionXUnidadCurricular: number;
  declare idLegajo: number;
  declare fechaDeInscripcion: string;
  declare condicion: "promocionado" | "regular" | "libre";
  declare idAdministrativo: number;
}

EstudianteXUnidadCurricular.init(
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
      references: {
        model: "division_x_unidad_curricular",
        key: "id"
      }
    },
    idLegajo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_legajo",
      references: {
        model: "legajo",
        key: "id"
      }
    },
    fechaDeInscripcion: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      field: "fecha_de_inscripcion"
    },
    condicion: {
      type: DataTypes.ENUM("promocionado", "regular", "libre"),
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
    tableName: "estudiante_x_unidad_curricular",
    timestamps: true,
  }
);

export default EstudianteXUnidadCurricular;