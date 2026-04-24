import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import sequelize from "../config/database/conexion.js";

class Curso extends Model<InferAttributes<Curso>, InferCreationAttributes<Curso>> {
    declare id: CreationOptional<number>;
    declare cupoEstudiantes: number | null;
    declare anioAcademico: number;
    declare idCicloLectivo: number;
    declare idAdministrativo: number;
}

Curso.init(
    {
        id: {
            type: DataTypes.INTEGER,
            autoIncrement: true,
            primaryKey: true
        },
        cupoEstudiantes: {
            type: DataTypes.INTEGER,
            allowNull: true,
            field: "cupo_estudiantes"
        },
        anioAcademico: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "anio_academico"
        },
        idCicloLectivo: {
            type: DataTypes.INTEGER,
            allowNull: false,
            field: "id_ciclo_lectivo",
            references: {
                model: "ciclos_lectivos",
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
        tableName: "cursos",
        timestamps: true,
    }
)

export default Curso;