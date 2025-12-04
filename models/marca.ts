import { DataTypes } from "sequelize";
import db from '../database/connection';

const Marca = db.define('marca', {
    id:{
        type: DataTypes.INTEGER,
        primaryKey: true
     },
    nombre:{
        type: DataTypes.STRING
    },
    fecha:{
        type: DataTypes.DATE,
    },
});

export default Marca;