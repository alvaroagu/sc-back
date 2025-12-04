import { Request, Response } from "express"
import productoHistorialPrecio from "../models/producto_historial_precio";


export const getHistorialPrecio = async (req: Request, res: Response) => {
    const { id_producto } = req.query;
    try {
        const dbHistorialPrecio = await productoHistorialPrecio.findAll({
            where: { id_producto },
            order: [['fecha_cambio', 'DESC']]
        }
    );
        return res.status(200).send(
            dbHistorialPrecio
        );
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}