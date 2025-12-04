import { DataTypes } from "sequelize";
import db from '../database/connection';

const DireccionHabladorPedido = db.define('direccion_hablador_pedido', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true
     },
    id_hablador_pedido:{
        type: DataTypes.INTEGER
    },
    direccion:{
        type: DataTypes.STRING,
    },
    estado:{
        type: DataTypes.INTEGER,
    },
});

export default DireccionHabladorPedido;