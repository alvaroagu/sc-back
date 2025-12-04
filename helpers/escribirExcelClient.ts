import { Response } from "express";
import ExcelJS from 'exceljs';
import path from 'path';
import { borrarArchivo } from "./eliminarArchivos";
import { Model } from "sequelize";

interface Producto {
    ID: string,
    codigo: string,
    nombre: string,
    categoria: string
    marca: string,
    precio: string,
}

export const escribirExcelCliente = async (dbProducto: Model<any, any>[], res: Response): Promise<void> => {
    try {

        let dataProducto: Producto[] = [];

        for (let producto of dbProducto) {
            let data: Producto = {
                ID: producto.getDataValue("idproducto"),
                codigo: producto.getDataValue("codigo").toUpperCase(),
                nombre: producto.getDataValue("nombre").toUpperCase(),
                marca: producto.getDataValue("marca")["nombre"].toUpperCase(),
                categoria: producto.getDataValue("categorium")["nombre"].toUpperCase(),
                precio: producto.getDataValue("precio2"),
            }
            dataProducto.push(data);
        }

        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Empresa y Productos');

        // Estilo para los títulos
        const titleStyle = {
            fill: { type: 'pattern', pattern: 'solid', fgColor: { argb: 'FFFFFF00' } }, // Amarillo
            font: { bold: true, color: { argb: 'FF000000' } } // Negro
        } as Partial<ExcelJS.Style>;

        // Información del cliente
        worksheet.getCell('A9').value = 'NOMBRE DE LA EMPRESA:';
        worksheet.getCell('A9').style = titleStyle;
        worksheet.getCell('B9').value = 'AUTOPARTES KOREA II';

        worksheet.getCell('A10').value = 'CIUDAD:';
        worksheet.getCell('A10').style = titleStyle;
        worksheet.getCell('B10').value = 'PUERTO ORDAZ';

        worksheet.getCell('A11').value = 'R.I.F:';
        worksheet.getCell('A11').style = titleStyle;
        worksheet.getCell('B11').value = 'J-31751663-0';

        worksheet.getCell('A12').value = 'TLF:';
        worksheet.getCell('A12').style = titleStyle;
        worksheet.getCell('B12').value = '04249064235';

        // Espacio antes de la tabla de productos
        worksheet.addRow([]);

        // Encabezados de productos
        const headers = ['CODIGO', 'NOMBRE', 'MARCA', 'PRECIO'];
        worksheet.addRow(headers);
        worksheet.getRow(14).eachCell(cell => cell.style = titleStyle);

        // Agregar productos
        dataProducto.forEach(producto => {
            // const total = producto.precio * producto.cantidad;
            worksheet.addRow([producto.codigo, producto.nombre, producto.marca, producto.precio]);
        });

        // Ajustar anchos de columnas
        worksheet.columns = [
            { width: 20 }, // CODIGO
            { width: 70 }, // NOMBRE
            { width: 20 }, // MARCA
            { width: 20 }, // CATEGORIA
            { width: 15 }, // PRECIO
        ];

        // Agregar imagen si existe
        // const imagePath = path.resolve('./public/img/logo-TheRoom.png'); // Ruta de la imagen
        const imageMainPath = path.resolve('public/img/main.png'); // Ruta de la imagen
        try {
            const imageId = workbook.addImage({ filename: imageMainPath, extension: 'png' });
            worksheet.addImage(imageId, { tl: { col: 0, row: 0 }, ext: { width: 450, height: 180, } });
        } catch (err) {
            console.log('No se pudo agregar la imagen:', err);
        }

        // Arreglo de imágenes adicionales
        const additionalImagePaths = [
            {
                path: path.resolve('public/img/1.png'),
                col: 3,
                row: 1,
            },
            {
                path: path.resolve('public/img/2.png'),
                col: 4,
                row: 1,
            },
            {
                path: path.resolve('public/img/3.png'),
                col: 5,
                row: 1,
            },
            {
                path: path.resolve('public/img/4.png'),
                col: 7,
                row: 1,
            },
            {
                path: path.resolve('public/img/5.png'),
                col: 9,
                row: 1,
            },
            {
                path: path.resolve('public/img/6.png'),
                col: 3,
                row: 7,
            },
            {
                path: path.resolve('public/img/7.png'),
                col: 4,
                row: 7,
            },
            {
                path: path.resolve('public/img/8.png'),
                col: 5,
                row: 7,
            },
            {
                path: path.resolve('public/img/9.png'),
                col: 7,
                row: 7,
            },
            {
                path: path.resolve('public/img/10.png'),
                col: 9,
                row: 7,
            },
        ];

        // Agregar imágenes adicionales
        additionalImagePaths.forEach((imagePath, index) => {
            try {
                const imageId = workbook.addImage({ filename: imagePath.path, extension: 'png' });
                // Ajustar la posición de las imágenes
                worksheet.addImage(imageId, {
                    tl: { col: imagePath.col, row: imagePath.row }, // Cambia '1' a la columna que desees
                    ext: { width: 100, height: 100 } // Ajusta el tamaño según sea necesario
                });
            } catch (err) {
                console.log(`No se pudo agregar la imagen ${index + 1}:`, err);
            }
        });


        // Guardar archivo temporal
        const filePath = './Lista_Producto_AP.xlsx';
        await workbook.xlsx.writeFile(filePath);

        res.set({
            'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
            'Content-Disposition': `attachment; filename="cliente_productos.xlsx"`,
            'Cache-Control': 'no-cache'
        });

        res.download(path.resolve(filePath), (err) => {
            if (err) {
                console.error(err);
                res.status(500).send('Error al descargar el archivo');
            } else {
                borrarArchivo(filePath);
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).send('Error al generar el archivo Excel');
    }
};
