import { Request, Response } from "express"
import PedidoAlmacen from "../models/pedido_almacen";
import path from 'path';
import fs from 'fs';
import FotoPedidoAlmacen from "../models/foto_pedido_almacen";
//import { insertarImagen } from "./foto_pedido_almacen";

export const getPedidoAlmacen = async (req: Request, res: Response) => {
    try {
        const dbPedidoAlmacen = await PedidoAlmacen.findAll();
        return res.status(200).send(
            dbPedidoAlmacen
        );
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}

export const postPedidoAlmacen = async (req: Request, res: Response) => {
    try {
        const request = req.body
        const files = req.files as Express.Multer.File[];
        const fechaActual = new Date();

        // para que retorne la fecha correcta que es la de venezuela en este caso
        fechaActual.setHours(fechaActual.getHours() - 4);

        const dbPedidoAlmacen = await PedidoAlmacen.create({
            nombre: request.nombre,
            pedido: request.pedido,
            descripcion: request.descripcion,
            fecha_creacion: fechaActual,
        });

        // Guardar el registro en la base de datos
        await dbPedidoAlmacen.save();


        // Obtener el ID del registro insertado
        const id_pedido_almacen = dbPedidoAlmacen.dataValues.id

        //await insertarImagen(files, id_pedido_almacen);

        for (const file of files) {
            // Obtener la extensión original del archivo
            const extension = path.extname(file.originalname).toLowerCase();

            // Generar un nombre único para el archivo
            const uniqueFileName = `pedido_${id_pedido_almacen}_${Math.floor(Math.random() * 10000) + id_pedido_almacen}${extension}`;

            // Mover el archivo a la ubicación deseada utilizando el nuevo nombre
            const newFilePath = path.join('uploads/pedidos/', uniqueFileName);
            fs.renameSync(file.path, newFilePath);

            // Guardar la URL del archivo (por ejemplo, en una base de datos)
            const dbFoto = await FotoPedidoAlmacen.create({
                id_pedido_almacen,
                img: uniqueFileName
            });

            // Guardar el registro en la base de datos
            await dbFoto.save();
        }

        // Generar repuesta exitosa
        return res.status(201).json({
            ok: true,
            msg: "Pedido registrado satisfactoriamente",
        });
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}