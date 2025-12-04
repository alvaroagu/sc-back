import { Request, Response } from "express"
import path from 'path';
import FotoPedidoAlmacen from "../models/foto_pedido_almacen";
import fs from 'fs';
//import sharp from 'sharp';

// export const insertarImagen = async (files: Express.Multer.File[], idPedido: string) => {
    
//     const compressedImagesPromises = files.map(async (file) => {
//         // Realizar la compresión de la imagen
//         const compressedImage = await sharp(file.path)
//             .resize({ width: 1500 }) // Ajusta el tamaño según sea necesario
//             .toBuffer();

//         // Obtener la extensión original del archivo
//         const extension = path.extname(file.originalname).toLowerCase();

//         // Guardar la imagen comprimida en el servidor
//         const filename = `pedido_${idPedido}_${Math.floor(Math.random() * 10000) + idPedido}${extension}`;

//         await sharp(compressedImage).toFile(path.join(file.destination, filename));

//         // Eliminar el archivo original
//         fs.unlinkSync(file.path);

//         // Guardar información en la base de datos
//         const dbFoto = await FotoPedidoAlmacen.create({
//             id_pedido_almacen: idPedido,
//             img: filename
//         });

//         // Guardar el registro en la base de datos
//         await dbFoto.save();
//     });

//     await Promise.all(compressedImagesPromises)
// }

export const getFotos = async (req: Request, res: Response) => {
    try {

        const idPedido = req.params.idPedido;

        const dbFotoComprobante = await FotoPedidoAlmacen.findAll({
            where: {
                id_pedido_almacen: idPedido
            }
        });

        return res.status(200).send(
            dbFotoComprobante
        );

    } catch (err) {
        console.error(err);
        res.status(500).json({ ok: false, message: 'No se encontró foto' });
    }
}

export const getFotoComprobante = async (req: Request, res: Response) => {
    const nombreFoto = req.params.nombreFoto;
    const uploadsFolderPath = path.join(__dirname, `../uploads/pedidos/${nombreFoto}`);
    res.sendFile(uploadsFolderPath);
}


export const postImagenPedido = async (req: Request, res: Response) => {

    try {
        const idPedido = req.params.idPedido;

        const files = req.files as Express.Multer.File[];

        if (!req.files || req.files.length === 0) {
            res.status(400).json({ msg: 'No se proporcionaron imágenes.' });
            return;
        }

        for (const file of files) {
            // Obtener la extensión original del archivo
            const extension = path.extname(file.originalname).toLowerCase();

            // Generar un nombre único para el archivo
            const uniqueFileName = `pedido_${idPedido}_${Math.floor(Math.random() * 10000) + idPedido}${extension}`;

            // Mover el archivo a la ubicación deseada utilizando el nuevo nombre
            const newFilePath = path.join('uploads/pedidos/', uniqueFileName);
            fs.renameSync(file.path, newFilePath);

            // Guardar la URL del archivo (por ejemplo, en una base de datos)
            const dbFoto = await FotoPedidoAlmacen.create({
                id_pedido_almacen: idPedido,
                img: uniqueFileName
            });

            // Guardar el registro en la base de datos
            await dbFoto.save();
        }

        // insertaImagen
        //await insertarImagen(files, idPedido);

        // Generar repuesta exitosa
        return res.status(201).json({
            ok: true,
            msg: "Pedido registrado satisfactoriamente",
        });

    } catch (error) {
        console.error('Error al subir y comprimir imágenes:', error);
        res.status(500).json({ ok: false, message: 'No se encontró foto' });
    }
}

export const deleteFotoPedidoAlmacen = async (req: Request, res: Response) => {

    const id = req.params.idFoto;

    console.log(id);

    try {

        const existeFoto = await FotoPedidoAlmacen.findOne({
            where: { id }
        });

        if(existeFoto){
            const nombre = existeFoto.getDataValue("img");

            FotoPedidoAlmacen.destroy({
                where: {
                    id
                }
            }).then(() => {
                fs.unlinkSync(path.join(__dirname, `../uploads/pedidos/${nombre}`));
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