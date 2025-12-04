import { Request, Response } from "express"
import TiendasWeb from "../models/tiendas_web";

export const getTiendasWeb = async (req: Request, res: Response) => {

    try {
           
        const dbTiendasWeb = await TiendasWeb.findAll(
            {
                where: {
                    estado: 1,
                }
            });

            return res.status(200).send(
                dbTiendasWeb
            );
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}