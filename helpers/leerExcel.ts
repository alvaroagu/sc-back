import { Request } from "express"
import XLSX from 'xlsx';
import fs from 'fs';
import { borrarArchivo } from "./eliminarArchivos";

export const leerExcel = (req: Request): any[] => {
    //Verifica si existge el excel
    if (Array.isArray(req.files)) {
        // si solo se cargó un archivo
        const workbook = XLSX.readFile(req.files[0].path);
        const workbookSheets = workbook.Sheets[workbook.SheetNames[0]];

        const dataExcel: ProductoExcelWeb[] = XLSX.utils.sheet_to_json(workbookSheets, { header: 1 })
            .slice(2) // Elimina la fila de encabezados
            .map((fila: any) => ({
                id: fila[0],
                codigo: fila[1],
                nombre: fila[2],
                categoria: fila[3],
                marca: fila[4],
                stock: fila[5],
                // Procesar precioSD
                precioSD: fila[6],
                // Procesar precioCD
                precioCD: fila[7],
                nuevo: fila[8] ? Boolean(fila[8]) : undefined,
            }));

        // Para eliminar el archivo
        borrarArchivo(req.files[0].path)

        return dataExcel;
    }
    return [];
}
