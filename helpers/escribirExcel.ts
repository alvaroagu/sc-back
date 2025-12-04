import { Response } from "express"
import XLSX from 'xlsx';
import { Model } from "sequelize";
import path from 'path';
import { borrarArchivo } from "./eliminarArchivos";

export const escribirExcel = (dbProducto: Model<any, any>[], res: Response): void => {
    try {

        const workbook = XLSX.utils.book_new();
        let sheet: any;
        let dataProducto: any[] = [];

        for (let producto of dbProducto) {
            let data = {
                ID: producto.getDataValue("producto")["idproducto"],
                Codigo: producto.getDataValue("producto")["codigo"].toUpperCase(),
                Nombre: producto.getDataValue("producto")["nombre"].toUpperCase(),
                Marca: (producto.getDataValue("producto")["marca"] === null) ? "SIN MARCA" : producto.getDataValue("producto")["marca"]["nombre"].toUpperCase(),
                Precio1: (producto.getDataValue("precio1")),
                Precio2: (producto.getDataValue("precio2")),
            }
            dataProducto.push(data);
        }
        
        sheet = XLSX.utils.json_to_sheet(dataProducto);
        XLSX.utils.book_append_sheet(workbook, sheet, "Sheet1");

        // Crea el excel y se le asigna el nombre
        XLSX.writeFile(workbook, "productos.xlsx");

        /*
        * Cada vez que se descarga un archivo se guarda en cache por ende para la 
        * proxima vez que se quiera descargar no se va a poder. Esta funcion sirve para
        * que no se guarde en cache y asi descargar todas las veces que el usuario quiera.
        */
        res.set({
            'Content-Type': 'text/plain',
            'Content-Disposition': `attachment; filename="productos.xlsx"`,
            'Cache-Control': 'no-cache'
        });

        // Descarga el archivo
        res.download(path.resolve('./productos.xlsx'), (err) => {
            if (err) {
                console.error(err);
                res.status(500).send('Error al descargar el archivo');
              } else {
                borrarArchivo('./productos.xlsx')
              }
        });
    } catch (e) {
        console.log(e);
    }
}