import { DataTypes } from "sequelize";
import db from '../database/connection';

const FotoProductoVenta = db.define('foto_producto_venta', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
     },
     id_ventas_web:{
        type: DataTypes.INTEGER,
     },
     img: {
        type: DataTypes.STRING
     },
});

export default FotoProductoVenta;