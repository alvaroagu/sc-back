import { DataTypes } from "sequelize";
import db from '../database/connection';

const Empleado = db.define('empleado', {
    idempleado:{
        type: DataTypes.INTEGER,
        primaryKey: true
     },
    distid:{
        type: DataTypes.STRING
    },
    cedula:{
        type: DataTypes.STRING,
    },
    nombre:{
        type:DataTypes.STRING
    },
    direccion:{
        type:DataTypes.TEXT
    },
    telefono:{
        type:DataTypes.STRING
    },
    correo:{
        type:DataTypes.STRING
    },
    comision:{
        type:DataTypes.DECIMAL
    },
    datecreated:{
        type:DataTypes.DATE
    },
});

export default Empleado;