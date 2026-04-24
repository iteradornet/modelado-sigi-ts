import { DataTypes, Model, InferAttributes, InferCreationAttributes, CreationOptional } from "sequelize";
import sequelize from "../config/database/conexion.js";

class DocumentoLegajo extends Model<InferAttributes<DocumentoLegajo>, InferCreationAttributes<DocumentoLegajo>> {
  declare id: CreationOptional<number>;
  declare idLegajo: number;
  declare idTipoDocumentoRequerido: number;
  declare idUsuarioCarga: number;
  declare urlArchivo: string;
  declare fechaCarga: CreationOptional<Date>;
  declare fechaVencimiento: Date | null;
  declare estado: string;
  declare idAdministrativo: number;
}

DocumentoLegajo.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    idLegajo: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_legajo",
      references: { model: "legajos", key: "id" },
    },
    idTipoDocumentoRequerido: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_tipo_documento_requerido",
      references: { model: "tipos_documento_requerido", key: "id" },
    },
    idUsuarioCarga: {
      type: DataTypes.INTEGER,
      allowNull: false,
      field: "id_usuario_carga",
      references: { model: "usuarios", key: "id" },
    },
    urlArchivo: {
      type: DataTypes.STRING(500),
      allowNull: false,
      field: "url_archivo",
    },
    fechaCarga: {
      type: DataTypes.DATEONLY,
      allowNull: false,
      defaultValue: DataTypes.NOW,
      field: "fecha_carga",
    },
    fechaVencimiento: {
      type: DataTypes.DATEONLY,
      allowNull: true,
      field: "fecha_vencimiento",
    },
    estado: {
      type: DataTypes.ENUM("APROBADO", "RECHAZADO", "PENDIENTE"),
      defaultValue: "PENDIENTE",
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
    tableName: "documentos_legajo",
    timestamps: false,
  }
);

export default DocumentoLegajo;