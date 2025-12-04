import { BOOLEAN, DataTypes } from "sequelize";
import db from '../database/connection';

const VentasWeb = db.define('ventas_web', {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
    },
    usuario_ml_id: {
        type: DataTypes.INTEGER
    },
    tienda_web_id: {
        type: DataTypes.INTEGER,
    },
    fecha_venta: {
        type: DataTypes.DATE,
    },
    telefono: {
        type: DataTypes.STRING,
    },
    nombre_cliente: {
        type: DataTypes.STRING,
    },
    forma_de_pago_id: {
        type: DataTypes.INTEGER,
    },
    estado: {
        type: DataTypes.BOOLEAN
    }
});

export default VentasWeb;