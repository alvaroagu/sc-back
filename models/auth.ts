import { DataTypes } from 'sequelize';
import db from '../database/connection';

const Auth = db.define('auth', {
    id_auth:{
        type: DataTypes.INTEGER,
        primaryKey: true
     },
    usuario:{
        type: DataTypes.INTEGER
     },
    email_user: {
        type: DataTypes.STRING
     },
    password:{
        type: DataTypes.STRING,
    },
    datecreated:{
        type: DataTypes.DATE
    },
    id_rol:{
        type: DataTypes.INTEGER
    },
    status:{
        type: DataTypes.BOOLEAN
    },
    distid:{
        type:DataTypes.STRING
    }
});


export default Auth;