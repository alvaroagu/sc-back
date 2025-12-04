import { Request, Response } from "express"
import Ubicaciones from "../models/ubicaciones"
import ProductoEnlace from "../models/producto_enlace";

export const getProductoEnlace = async (req: Request, res: Response) => {

    try {
        const { productoid } = req.params;


        const dbProductoEnlace = await ProductoEnlace.findAll({
            // attributes: { exclude: ['id_almacenista'] },
            where: {
                productoid
            }
        });
        return res.status(200).json({
            ok: true,
            enlace: dbProductoEnlace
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

export const postProductoEnlace = async (req: Request, res: Response) => {

    try {
        const { id_producto, enlace } = req.body;

        const dbProductoEnlace = await ProductoEnlace.create({
            id_producto,
            enlace,
            'is_active': 1
        });

        // Guardar el registro en la base de datos
        await dbProductoEnlace.save();

        // Generar repuesta exitosa
        return res.status(201).json({
            ok: true,
            msg: "Enlace registrada satisfactoriamente",
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}


export const deleteProductoEnlace = async (req: Request, res: Response) => {

    const { id } = req.params;
    try {
        Ubicaciones.destroy({
            where: {
                id
            }
        }).then(() => {
            return res.status(200).json({
                ok: true,
                msg: "Ubicación eliminado exitosamente",
            });
        });
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}