import { DataTypes } from "sequelize";
import db from '../database/connection';

const PedidoAlmacen = db.define('pedido_almacen', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
     },
     nombre:{
        type: DataTypes.STRING,
     },
     pedido: {
        type: DataTypes.STRING
     },
     descripcion:{
        type: DataTypes.STRING,
    },
    fecha_creacion:{
        type: DataTypes.DATE
    },
});

export default PedidoAlmacen;