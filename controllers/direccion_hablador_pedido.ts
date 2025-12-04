import { Request, Response } from "express"
import DireccionHabladorPedido from "../models/direccion_hablador_pedido";
import HabladorPedidoInfo from "../models/hablador_pedido_info";

export const getDireccionHablador = async (req: Request, res: Response) => {


    const { cliente } = req.query;

    DireccionHabladorPedido.belongsTo(HabladorPedidoInfo, { foreignKey: 'id_hablador_pedido' })

    try {
        const dbDireccion = await DireccionHabladorPedido.findAll({
            include: [
                {
                    // attributes: ['id', 'nombre'],
                    model: HabladorPedidoInfo,
                    required: true,
                    where: {
                        cliente
                    }
                },
            ],
            // where: {
            //     id_hablador_pedido: id
            // }
        });
        return res.status(200).json({
            ok: true,
            direccionHablador: dbDireccion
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

export const postDireccionHabladorPedido = async (req: Request, res: Response) => {

    try {
        const { id_hablador_pedido, direccion } = req.body;

        const dbDireccion = await DireccionHabladorPedido.create({
            id_hablador_pedido,
            direccion,
            estado: 1
        });

        // Guardar el registro en la base de datos
        await dbDireccion.save();

        // Generar repuesta exitosa
        return res.status(201).json({
            ok: true,
            msg: "Cliente registrado satisfactoriamente",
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
