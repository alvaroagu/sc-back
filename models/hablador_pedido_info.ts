import { DataTypes } from "sequelize";
import db from '../database/connection';

const HabladorPedidoInfo = db.define('hablador_pedido_info', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true
     },
    cliente:{
        type: DataTypes.STRING
    },
    riff:{
        type: DataTypes.STRING,
    },
    estado:{
        type: DataTypes.INTEGER,
    },
});

export default HabladorPedidoInfo;