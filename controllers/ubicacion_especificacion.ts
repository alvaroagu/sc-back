import { Request, Response } from "express"
import UbicacionEspecificacion from "../models/ubicacion_especificacion";


export const getEspecificaciones = async (req: Request, res: Response) => {

    try {

        const dbEspecificacion = await UbicacionEspecificacion.findAll(
            {
                where: {
                    estado: 1,
                }
            });

        return res.status(200).send(
            dbEspecificacion
        );
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}


export const postEspecificaciones = async (req: Request, res: Response) => {

    try {
        const { especificacion } = req.body;

        const dbEspecificacionVerificacion = await UbicacionEspecificacion.findOne({
            where: {
                zona_especificacion: especificacion,
                estado: 0
            }
        })

        if (dbEspecificacionVerificacion) {
            UbicacionEspecificacion.update(
                { estado: 1, },
                { where: { zona_especificacion: especificacion, } })

            // Generar repuesta exitosa
            return res.status(201).json({
                ok: true,
                msg: "Especificacion registrada satisfactoriamente",
            });
        }


        const dbEspecificacionVerificacion2 = await UbicacionEspecificacion.findOne({
            where: {
                zona_especificacion: especificacion,
            }
        })

        if (dbEspecificacionVerificacion2) {

            return res.status(400).json({
                ok: false,
                status: "400",
                msg: "Ya hay una zona especifica con ese nombre",
            });

        }
        
        const dbEspecificacion = await UbicacionEspecificacion.create({
            zona_especificacion: especificacion,
            estado: 1
        });

        // Guardar el registro en la base de datos
        await dbEspecificacion.save();

        // Generar repuesta exitosa
        return res.status(201).json({
            ok: true,
            msg: "Especificacion registrada satisfactoriamente",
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


export const deleteEspecificaciones = async (req: Request, res: Response) => {

    const { especificacion } = req.query;

    try {
        UbicacionEspecificacion.update(
            { estado: 0, },
            { where: { id: especificacion } })

        return res.status(200).json({ ok: true, msg: "Zona especifica eliminado exitosamente", });

    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}