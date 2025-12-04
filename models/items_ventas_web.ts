import { DataTypes } from "sequelize";
import db from '../database/connection';

const ItemsVentasWeb = db.define('items_ventas_web', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    producto_id: {
        type: DataTypes.INTEGER,
    },
    ventas_web_id: {
        type: DataTypes.INTEGER
    },
    cantidad_vendida: {
        type: DataTypes.INTEGER,
    },
    estado: {
        type: DataTypes.BOOLEAN
    },
    precio2:{
        type:DataTypes.DECIMAL
    },
    precio_porc:{
        type: DataTypes.DECIMAL
    },
    precio2_porc:{
        type: DataTypes.DECIMAL
    },
    estado_venta:{
        type: DataTypes.STRING
    },
});

export default ItemsVentasWeb;