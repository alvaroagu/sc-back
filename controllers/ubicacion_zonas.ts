import { Request, Response } from "express"
import ubicacionZonas from "../models/ubicacion_zonas";

export const getZonas = async (req: Request, res: Response) => {

    try {

        const dbZonas = await ubicacionZonas.findAll(
            {
                where: {
                    estado: 1,
                }
            });

        return res.status(200).send(
            dbZonas
        );
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}

export const postZona = async (req: Request, res: Response) => {

    try {
        const { zona } = req.body;


        let zonaE = '(AM) ' + zona;

        const dbZonaVerificacion = await ubicacionZonas.findOne({
            where: {
                zona: zonaE,
                estado: 0
            }
        })

        if (dbZonaVerificacion) {
            ubicacionZonas.update(
                { estado: 1, },
                { where: { zona: '(AM) ' + zona } })

            // Generar repuesta exitosa
            return res.status(201).json({
                ok: true,
                msg: "Zona registrada satisfactoriamente",
            });
        }

        const dbZonaVerificacion2 = await ubicacionZonas.findOne({
            where: {
                zona: zonaE,
            }
        })

        if (dbZonaVerificacion2) {

            return res.status(400).json({
                ok: false,
                status: "400",
                msg: "Ya hay una zona con ese nombre",
            });

        }

        const dbZona = await ubicacionZonas.create({
            zona: '(AM) ' + zona,
            estado: 1
        });

        // Guardar el registro en la base de datos
        await dbZona.save();

        // Generar repuesta exitosa
        return res.status(201).json({
            ok: true,
            msg: "Zona registrada satisfactoriamente",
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

export const deleteZona = async (req: Request, res: Response) => {

    const { zona } = req.query;

    try {
        ubicacionZonas.update(
            { estado: 0, },
            { where: { id: zona } })

        return res.status(200).json({ ok: true, msg: "Zona eliminado exitosamente", });

    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}
