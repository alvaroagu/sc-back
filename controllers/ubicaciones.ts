import { Request, Response } from "express"
import Ubicaciones from "../models/ubicaciones"
import Almacenista from "../models/almacenista";
import FotoUbicacion from "../models/foto_ubicacion";

export const getUbicaciones = async (req: Request, res: Response) => {

    try {
        const { distid, productoid } = req.params;

        Ubicaciones.belongsTo(Almacenista, { foreignKey: 'id_almacenista' })
        Ubicaciones.hasMany(FotoUbicacion, { foreignKey: 'id_ubicacion' });

        const dbUbicacion = await Ubicaciones.findAll({
            attributes: { exclude: ['id_almacenista'] },
            include: [{
                // attributes: ['nombre'],
                model: Almacenista,
                // required: true
            }, {
                model: FotoUbicacion,
                separate: true,
            }],
            where: {
                distid,
                productoid
            }
        });
        return res.status(200).json({
            ok: true,
            ubicaciones: dbUbicacion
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

export const postUbicaciones = async (req: Request, res: Response) => {

    try {
        const { distid, productoid, ubicacion, cantidad, almacenista } = req.body;

        const dbUbicaciones = await Ubicaciones.create({
            productoid,
            distid,
            ubicacion,
            cantidad,
            fecha_modificacion: new Date(),
            id_almacenista: almacenista
        });

        // Guardar el registro en la base de datos
        await dbUbicaciones.save();

        // Generar repuesta exitosa
        return res.status(201).json({
            ok: true,
            msg: "Ubicación registrada satisfactoriamente",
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


export const deleteUbicaciones = async (req: Request, res: Response) => {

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