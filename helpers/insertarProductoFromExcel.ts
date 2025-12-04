import { Model, ModelStatic } from "sequelize";
import { ProductoExcel } from "../interfaces/producto-excel";

export const insertarProductoFromExcel = (dataExcel: ProductoExcelWeb, datecreated:String, marca:number,
    modelo: ModelStatic<Model<any, any>>) => {
   return modelo.build({
       idproducto: dataExcel.id,
       categoriaid: 0,
       subcategoriaid: 0,
       codigo: dataExcel.codigo || "",
       distid: "RRR555",
       nombre: dataExcel.nombre || "",
       marca_id: marca,
       ivacompra: 16.00,
       ivaventa: 16.00,
       costoc: 0.000,
       precio1: 0.00,
       precio2: 0.00,
       precio3: 0.000,
       precio4: 0.000,
       ganancia1: 0.00,
       ganancia2: 0.00,
       ganancia3: 0.00,
       ganancia4: 0.00,
       precioiva1: 0.000,
       precioiva2: 0.000,
       precioiva3: 0.000,
       precioiva4: 0.000,
       comprometida: 0,
       restringido: 0,
       reserva: 0,
       seriales: 0,
       codigos: 0,
       medidas: 0,
       ancho: '',
       alto: '',
       largo: '',
       peso: '',
       datecreated: datecreated,
       status: 1,
       gasto: 0,
       zona: 0
   });
}