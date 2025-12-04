import { Request, Response } from "express"
import path from 'path';
import fs from 'fs';
import FotoZonaspecificacion from "../models/foto_zona_especificacion";


const pathFotoZona = 'uploads/ubicaciones/';

export const getFotosUbicacion = async (req: Request, res: Response) => {
    try {

        const idzona = req.params.idzona;
        const idEspecificacion = req.params.idespecificacion;

        const dbFotoUbicacion = await FotoZonaspecificacion.findAll({
            where: {
                id_zona: idzona,
                id_especificacion: idEspecificacion
            }
        });

        // return res.status(200).json({
        //     ok: true,
        //     fotosComprobante: dbFotoComprobante
        // });

        return res.status(200).send(
            dbFotoUbicacion
        );

    } catch (err) {
        console.error(err);
        res.status(500).json({ ok: false, message: 'Error al subir las imágenes' });
    }
}

export const getFotoUbicacion = async (req: Request, res: Response) => {
    const nombreFoto = req.params.nombreFoto;
    const uploadsFolderPath = path.join(__dirname, `../uploads/ubicaciones/${nombreFoto}`);
    res.sendFile(uploadsFolderPath);
}

export const postImagenUbicacion = async (req: Request, res: Response) => {
    try {

        const idzona = req.params.idzona;
        const idEspecificacion = req.params.idespecificacion;

        const files = req.files as Express.Multer.File[];

        for (const file of files) {
            // Obtener la extensión original del archivo
            const extension = path.extname(file.originalname).toLowerCase();

            // Generar un nombre único para el archivo
            const uniqueFileName = `ubicacion_${idzona}_${Math.floor(Math.random() * 10000) + idEspecificacion}${extension}`;

            // Mover el archivo a la ubicación deseada utilizando el nuevo nombre
            const newFilePath = path.join(`${pathFotoZona}`, uniqueFileName);
            fs.renameSync(file.path, newFilePath);

            // Guardar la URL del archivo (por ejemplo, en una base de datos)
            const dbFoto = await FotoZonaspecificacion.create({
                id_zona: idzona,
                id_especificacion: idEspecificacion,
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

export const deleteFotoProducto = async (req: Request, res: Response) => {

    const id = req.params.idFoto;

    try {

        const existeFoto = await FotoZonaspecificacion.findOne({
            where: { id }
        });

        if (existeFoto) {
            const nombre = existeFoto.getDataValue("img");

            FotoZonaspecificacion.destroy({
                where: {
                    id
                }
            }).then(() => {
                fs.unlinkSync(path.join(__dirname, `../${pathFotoZona + nombre}`));
                return res.status(200).json({
                    ok: true,
                    msg: "Foto eliminado exitosamente",
                });
            });
        }
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}