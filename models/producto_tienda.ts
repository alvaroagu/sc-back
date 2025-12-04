import { DataTypes } from "sequelize";
import db from '../database/connection';

const ProductoTienda = db.define('producto_tienda', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    id_producto: {
        type: DataTypes.INTEGER,

    },
    tienda: {
        type: DataTypes.STRING,

    },
    precio1: {
        type: DataTypes.DECIMAL
    },
    precio2: {
        type: DataTypes.DECIMAL
    },
    activo: {
        type: DataTypes.INTEGER
    },
    datecreated:{
        type: DataTypes.DATE
    }
});

export default ProductoTienda;