import { DataTypes } from "sequelize";
import db from '../database/connection';

const ProductoMercadolibreTemp = db.define('productos_mercadolibre_temp', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true
     },
    id_producto: {
        type: DataTypes.INTEGER
     },
    precio1:{
        type: DataTypes.DECIMAL,
    },
    precio2:{
        type:DataTypes.DECIMAL
    },
    precio1_porc:{
        type: DataTypes.DECIMAL
    },
    precio2_porc:{
        type: DataTypes.DECIMAL
    },
    precio3_porc:{
        type: DataTypes.DECIMAL
    },
    id_usuario_ml:{
        type: DataTypes.INTEGER
    }
});

export default ProductoMercadolibreTemp;