import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import sequelize from "../config/database/conexion.js";

class MesaExamen extends Model<InferAttributes<MesaExamen>, InferCreationAttributes<MesaExamen>> {
  declare id: CreationOptional<number>;
  declare turnoExamenId: number;
  declare unidadCurricularId: number;
  declare fecha: Date;
  declare hora: string;
  declare idDocentePresidente: number;
  declare idDocenteVocal1: number;
  declare idDocenteVocal2: number;
  declare totalInscripto: number;
  declare totalAprobados: number;
  declare totalDesaprobados: number;
  declare totalAusentes: number;
  declare tipo: string;
  declare activo: CreationOptional<boolean>;
  declare idAdministrativo: number;
}

MesaExamen.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    turnoExamenId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "turno_examen_id",
      references: { model: "turnos_examen", key: "id" },
    },
    unidadCurricularId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "unidad_curricular_id",
      references: { model: "unidades_curriculares", key: "id" },
    },
    fecha: {
      type: DataTypes.DATEONLY,
      allowNull: false,
    },
    hora: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    idDocentePresidente: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_docente_presidente",
      references: { model: "docentes", key: "id" },
    },
    idDocenteVocal1: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_docente_vocal1",
      references: { model: "docentes", key: "id" },
    },
    idDocenteVocal2: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_docente_vocal2",
      references: { model: "docentes", key: "id" },
    },
    totalInscripto: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      field: "total_inscripto",
    },
    totalAprobados: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      field: "total_aprobados",
    },
    totalDesaprobados: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      field: "total_desaprobados",
    },
    totalAusentes: {
      type: DataTypes.INTEGER,
      defaultValue: 0,
      field: "total_ausentes",
    },
    tipo: {
      type: DataTypes.ENUM("ORDINARIO", "EXTRAORDINARIO", "RECUPERACION"),
      allowNull: false,
    },
    activo: {
      type: DataTypes.BOOLEAN,
      defaultValue: true,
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
    tableName: "mesas_examen",
    timestamps: true,
  }
);

export default MesaExamen;