import { DataTypes } from "sequelize";
import db from '../database/connection';

const FormasDePago = db.define('formas_de_pagos', {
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

export default FormasDePago;