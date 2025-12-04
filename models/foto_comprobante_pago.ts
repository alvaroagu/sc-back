import { DataTypes } from "sequelize";
import db from '../database/connection';

const FotoComprobantePago = db.define('foto_comprobante_pago', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true
    },
    id_ventas_web: {
        type: DataTypes.INTEGER,
    },
    img: {
        type: DataTypes.STRING,
    },
});

export default FotoComprobantePago;