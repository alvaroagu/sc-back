import { DataTypes } from "sequelize";
import db from '../database/connection';

const Ubicaciones = db.define('ubicaciones', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true
     },
    productoid:{
        type: DataTypes.INTEGER,
    },
    distid:{
        type:DataTypes.STRING
    },
    ubicacion:{
        type: DataTypes.STRING,
     },
     cantidad:{
        type: DataTypes.INTEGER,
     },
     fecha_modificacion:{
        type: DataTypes.DATE,
     },
});

export default Ubicaciones;