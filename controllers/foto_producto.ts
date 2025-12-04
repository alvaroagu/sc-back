import { Request, Response } from "express"
import path from 'path';
import fs from 'fs';
import FotoProducto from "../models/foto_producto";

const pathProducto = 'uploads/productos/';

export const getFotoProducto = async (req: Request, res: Response) => {
    const nombreFoto = req.params.nombreFoto;
    const uploadsFolderPath = path.join(__dirname, `../${pathProducto + nombreFoto}`);
    res.sendFile(uploadsFolderPath);
}

export const getFotoById = async (req: Request, res: Response) => {
    try {
        const { producto_id } = req.query;

        const dbFoto = await FotoProducto.findAll({
            where: {
                producto_id
            }
        });
        return res.status(200).json({
            foto_producto: dbFoto
        });
    }
    catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}

export const postImagenFoto = async (req: Request, res: Response) => {

    try {
        const idProducto = req.params.idProducto;

        const files = req.files as Express.Multer.File[];

        if (!req.files || req.files.length === 0) {
            res.status(400).json({ msg: 'No se proporcionaron imágenes.' });
            return;
        }

        for (const file of files) {
            // Obtener la extensión original del archivo
            const extension = path.extname(file.originalname).toLowerCase();

            // Generar un nombre único para el archivo
            const uniqueFileName = `pro_${idProducto}_${Math.floor(Math.random() * 10000) + idProducto}${extension}`;

            // Mover el archivo a la ubicación deseada utilizando el nuevo nombre
            const newFilePath = path.join(`${pathProducto}`, uniqueFileName);
            fs.renameSync(file.path, newFilePath);

            // Guardar la URL del archivo (por ejemplo, en una base de datos)
            const dbFoto = await FotoProducto.create({
                producto_id: idProducto,
                img: uniqueFileName
            });

            // Guardar el registro en la base de datos
            await dbFoto.save();
        }

        // Generar repuesta exitosa
        return res.status(201).json({
            ok: true,
            msg: "Foto del producto registrado satisfactoriamente",
        });

    } catch (error) {
        console.error('Error al subir y comprimir imágenes:', error);
        res.status(500).json({ ok: false, message: 'No se encontró foto' });
    }
}

export const deleteFotoProducto = async (req: Request, res: Response) => {

    const id = req.params.idFoto;

    try {

        const existeFoto = await FotoProducto.findOne({
            where: { id }
        });

        if (existeFoto) {
            const nombre = existeFoto.getDataValue("img");

            FotoProducto.destroy({
                where: {
                    id
                }
            }).then(() => {
                fs.unlinkSync(path.join(__dirname, `../${pathProducto + nombre}`));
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