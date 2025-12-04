import { Request, Response } from "express"
import Almacenista from "../models/almacenista";

export const getAlmacenista = async (req: Request, res: Response) => {

    try {
           
        const dbAlmacenista = await Almacenista.findAll(
            {
                where: {
                    activo: 1,
                }
            });

            return res.status(200).send(
                dbAlmacenista
            );
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}