import { DataTypes } from "sequelize";
import db from '../database/connection';

const ubicacionZonas = db.define('ubicacion_zonas', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    zona: {
        type: DataTypes.STRING,
    },
    estado: {
        type: DataTypes.INTEGER,
    },
});

export default ubicacionZonas;