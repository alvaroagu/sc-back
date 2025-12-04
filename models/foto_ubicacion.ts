import { DataTypes } from "sequelize";
import db from '../database/connection';

// MODELO NO SE ESTA USANDO
const FotoUbicacion = db.define('foto_ubicacion', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    id_ubicacion: {
        type: DataTypes.INTEGER,
    },
    img: {
        type: DataTypes.STRING,
    },
});

export default FotoUbicacion;