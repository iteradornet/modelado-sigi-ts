import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import sequelize from "../config/database/conexion.js";

class CicloLectivo extends Model<InferAttributes<CicloLectivo>, InferCreationAttributes<CicloLectivo>> {
    declare id: CreationOptional<number>;
    declare anio: number;
    declare activo: CreationOptional<boolean>;
    declare fechaInicio: string;
    declare fechaFin: string;
    declare idAdministrativo: number;
}

CicloLectivo.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        anio: {
            type: DataTypes.INTEGER,
            allowNull: false
        },
        activo: {
            type: DataTypes.BOOLEAN,
            defaultValue: true
        },
        fechaInicio: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        fechaFin: {
            type: DataTypes.DATEONLY,
            allowNull: false
        },
        idAdministrativo: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "id_administrativo",
            references: {
                model: "administrativos",
                key: "id",
            },
        }
    },
    {
        sequelize,
        tableName: "ciclos_lectivos",
        timestamps: true,
    }
)

export default CicloLectivo;