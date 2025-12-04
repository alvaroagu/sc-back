import { DataTypes } from "sequelize";
import db from '../database/connection';

const FotoProducto = db.define('foto_producto', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
     },
     producto_id:{
        type: DataTypes.INTEGER,
     },
     img: {
        type: DataTypes.STRING
     },
});

export default FotoProducto;