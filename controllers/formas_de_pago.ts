import { Request, Response } from "express"
import FormasDePago from "../models/formas_de_pagos";

export const getFormasDePago = async (req: Request, res: Response) => {

    try {
           
        const dbFormaDePago = await FormasDePago.findAll(
            {
                where: {
                    estado: 1,
                }
            });

            return res.status(200).send(
                dbFormaDePago
            );
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}