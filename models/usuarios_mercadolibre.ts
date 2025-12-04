import { DataTypes } from "sequelize";
import db from '../database/connection';

const UsuariosMercadoLibre = db.define('usuarios_mercadolibre', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true
     },
    correo:{
        type: DataTypes.STRING,
    },
    estado:{
        type:DataTypes.BOOLEAN
    },
    id_empleado:{
        type: DataTypes.INTEGER,
     },
});

export default UsuariosMercadoLibre;