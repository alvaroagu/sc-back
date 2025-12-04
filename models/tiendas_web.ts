import { DataTypes } from "sequelize";
import db from '../database/connection';

const TiendasWeb = db.define('tiendas_web', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING,
    },
    estado: {
        type: DataTypes.INTEGER,
    },
});

export default TiendasWeb;