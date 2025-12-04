import { DataTypes } from "sequelize";
import db from '../database/connection';

const FotoPedidoAlmacen = db.define('foto_pedido_almacen', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
     },
     id_pedido_almacen:{
        type: DataTypes.INTEGER,
     },
     img: {
        type: DataTypes.STRING
     },
});

export default FotoPedidoAlmacen;