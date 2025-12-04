import { Request, Response } from "express"
import path from 'path';
import fs from 'fs';
import FotoComprobantePago from "../models/foto_comprobante_pago"

export const getFotos = async (req: Request, res: Response) => {
    try {

        const idVenta = req.params.idVenta;

        const dbFotoComprobante = await FotoComprobantePago.findAll({
            where: {
                id_ventas_web: idVenta
            }
        });

        // return res.status(200).json({
        //     ok: true,
        //     fotosComprobante: dbFotoComprobante
        // });

        return res.status(200).send(
            dbFotoComprobante
        );

    } catch (err) {
        console.error(err);
        res.status(500).json({ ok: false, message: 'Error al subir las imágenes' });
    }
}

export const getFotoComprobante = async (req: Request, res: Response) => {
    const nombreFoto = req.params.nombreFoto;
    const uploadsFolderPath = path.join(__dirname, `../uploads/comprobantes/${nombreFoto}`);
    res.sendFile(uploadsFolderPath);
}

export const postImagenVentas = async (req: Request, res: Response) => {
    try {

        const idVenta = req.params.idVenta;

        const files = req.files as Express.Multer.File[];

        for (const file of files) {
            // Obtener la extensión original del archivo
            const extension = path.extname(file.originalname).toLowerCase();

            // Generar un nombre único para el archivo
            const uniqueFileName = `comprobante_${idVenta}_${Math.floor(Math.random() * 10000) + idVenta}${extension}`;

            // Mover el archivo a la ubicación deseada utilizando el nuevo nombre
            const newFilePath = path.join('uploads/comprobantes/', uniqueFileName);
            fs.renameSync(file.path, newFilePath);

            // Guardar la URL del archivo (por ejemplo, en una base de datos)
            const dbFoto = await FotoComprobantePago.create({
                id_ventas_web: idVenta,
                img: uniqueFileName
            });

            // Guardar el registro en la base de datos
            await dbFoto.save();
        }

        res.status(200).json({ ok: true, message: 'Imágenes subidas correctamente' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ ok: false, message: 'Error al subir las imágenes' });
    }

}