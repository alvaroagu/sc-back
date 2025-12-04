import { DataTypes } from "sequelize";
import db from '../database/connection';

const UbicacionEspecificacion = db.define('ubicacion_especificacion', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    zona_especificacion: {
        type: DataTypes.STRING,
    },
    estado: {
        type: DataTypes.INTEGER,
    },
});

export default UbicacionEspecificacion;