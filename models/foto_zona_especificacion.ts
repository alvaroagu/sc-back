import { DataTypes } from "sequelize";
import db from '../database/connection';

const FotoZonaspecificacion = db.define('foto_zona_especificacion', {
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
    img: {
        type: DataTypes.STRING,
    },
});

export default FotoZonaspecificacion;