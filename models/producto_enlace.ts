import { DataTypes } from "sequelize";
import db from '../database/connection';

const ProductoEnlace = db.define('producto_enlace', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true
     },
    id_producto:{
        type: DataTypes.INTEGER,
    },
    enlace:{
        type:DataTypes.STRING
    },
     is_active:{
        type: DataTypes.INTEGER,
     },
});

export default ProductoEnlace;