import { DataTypes } from "sequelize";
import db from '../database/connection';

const Almacenista = db.define('almacenista', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING,
    },
    fecha_ingreso: {
        type: DataTypes.DATE
    },
    fecha_retiro: {
        type: DataTypes.DATE
    },
    activo: {
        type: DataTypes.BOOLEAN,
    },
});

export default Almacenista;