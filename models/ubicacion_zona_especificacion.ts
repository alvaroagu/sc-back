import { DataTypes } from "sequelize";
import db from '../database/connection';

const UbicacionZonaspecificacion = db.define('ubicacion_zona_especificacion', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    id_zona: {
        type: DataTypes.INTEGER,
    },
    id_especificacion: {
        type: DataTypes.INTEGER,
    },
    id_producto: {
        type: DataTypes.INTEGER,
    },
    estado: {
        type: DataTypes.INTEGER,
    },
});

export default UbicacionZonaspecificacion;