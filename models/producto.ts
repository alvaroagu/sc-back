import { DataTypes } from "sequelize";
import db from '../database/connection';

const Producto = db.define('producto', {
    idproducto:{
        type: DataTypes.INTEGER,
        primaryKey: true
     },
    categoriaid:{
        type: DataTypes.INTEGER,
        
     },
    subcategoriaid: {
        type: DataTypes.INTEGER
     },
    codigo:{
        type: DataTypes.STRING,
    },
    distid:{
        type: DataTypes.STRING
    },
    nombre:{
        type: DataTypes.STRING
    },
    marca_id: {
        type: DataTypes.INTEGER
    },
    ivacompra:{
        type: DataTypes.DECIMAL
    },
    ivaventa:{
        type: DataTypes.DECIMAL
    },
    costoc:{
        type: DataTypes.DECIMAL
    },
    precio1:{
        type: DataTypes.DECIMAL
    },
    precio2:{
        type: DataTypes.DECIMAL
    },
    precio3:{
        type: DataTypes.DECIMAL
    },
    precio4:{
        type: DataTypes.DECIMAL
    },
    ganancia1:{
        type: DataTypes.DECIMAL
    },
    ganancia2:{
        type: DataTypes.DECIMAL
    },
    ganancia3:{
        type: DataTypes.DECIMAL
    },
    ganancia4:{
        type: DataTypes.DECIMAL
    },
    precioiva1:{
        type: DataTypes.DECIMAL
    },
    precioiva2:{
        type: DataTypes.DECIMAL
    },
    precioiva3:{
        type: DataTypes.DECIMAL
    },
    precioiva4:{
        type: DataTypes.DECIMAL
    },
    comprometida:{
        type: DataTypes.INTEGER
    },
    restringido:{
        type: DataTypes.INTEGER
    },
    reserva:{
        type: DataTypes.INTEGER
    },
    seriales:{
        type: DataTypes.INTEGER
    },
    codigos:{
        type: DataTypes.INTEGER
    },
    medidas:{
        type: DataTypes.INTEGER
    },
    ancho:{
        type: DataTypes.STRING
    },
    alto:{
        type: DataTypes.STRING
    },
    largo:{
        type: DataTypes.STRING
    },
    peso:{
        type: DataTypes.STRING
    },
    
    datecreated:{
        type:DataTypes.DATE
    },
    status: {
        type: DataTypes.INTEGER
    },
    gasto:{
        type: DataTypes.INTEGER
    },
    zona:{
        type: DataTypes.INTEGER
    }
});

export default Producto;