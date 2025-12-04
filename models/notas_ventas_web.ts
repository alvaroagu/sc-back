import { DataTypes } from "sequelize";
import db from '../database/connection';

const NotasVentasWeb = db.define('notas_ventas_web', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
     },
     id_ventas_web:{
        type: DataTypes.INTEGER,
     },
     nota2: {
        type: DataTypes.STRING
     },
     nota3:{
        type: DataTypes.STRING,
    },
});

export default NotasVentasWeb;