import { DataTypes } from "sequelize";
import db from '../database/connection';

const productoHistorialPrecio = db.define('producto_historial_precio', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true
     },
    id_producto: {
        type: DataTypes.INTEGER
     },
    precio_viejo:{
        type: DataTypes.DECIMAL,
    },
    fecha_cambio:{
        type:DataTypes.DATE
    }
});

export default productoHistorialPrecio;