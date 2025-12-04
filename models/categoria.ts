import { DataTypes, Model, Optional } from "sequelize";
import db from '../database/connection';

const Categoria = db.define('categoria', {
    idcategoria:{
        type: DataTypes.INTEGER,
        primaryKey: true
     },
    nombre:{
        type: DataTypes.STRING,
     },
    // descripcion: {
    //     type: DataTypes.STRING
    //  },
});

export default Categoria;