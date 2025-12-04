import { Request, Response } from "express"
import HabladorPedidoInfo from "../models/hablador_pedido_info";

export const getInfoHablador = async (req: Request, res: Response) => {

    try {
        const dbHablador = await HabladorPedidoInfo.findAll();
        return res.status(200).json({
            ok: true,
            habladores: dbHablador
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

export const postInfoHablador = async (req: Request, res: Response) => {

    try {
        const { cliente, rif } = req.body;

        // Ver si hace match el cliente
        const dbCliente = await HabladorPedidoInfo.findOne({
            where: {
                cliente
            }
        });

        if (dbCliente) {
            return res.status(400).json({
                ok: false,
                msg: "El cliente ya existe"
            });
        }


        const dbHablador = await HabladorPedidoInfo.create({
            cliente,
            riff: rif,
            estado: 1
        });

        // Guardar el registro en la base de datos
        await dbHablador.save();

        // Generar repuesta exitosa
        return res.status(201).json({
            ok: true,
            msg: "Hablador registrado satisfactoriamente",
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
