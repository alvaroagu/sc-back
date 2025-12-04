import { DataTypes } from "sequelize";
import db from '../database/connection';

const NotasProductos = db.define('notas_productos', {
    id_nota:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
     },
     id_producto:{
        type: DataTypes.INTEGER,
     },
     peso: {
        type: DataTypes.STRING
     },
     alto:{
        type: DataTypes.STRING,
    },
    ancho:{
        type: DataTypes.STRING
    },
    largo:{
        type: DataTypes.STRING
    },
    precioEstimado:{
        type:DataTypes.STRING
    },
    nota:{
        type:DataTypes.STRING
    },
});

export default NotasProductos;