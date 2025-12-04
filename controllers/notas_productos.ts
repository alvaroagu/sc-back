import { Request, Response } from "express"
import NotasProductos from "../models/notas_productos";


export const getNotasById = async (req: Request, res: Response) => {

    const { id_producto } = req.query

    try {
        if (id_producto) {
            // Busca en la tabla: notas_productos_mercadolibre, la nota correspondiente al id
            const dbNota = await NotasProductos.findOne({
                attributes: { exclude: ['id_nota', 'id_producto'] },
                where: {
                    id_producto,
                }
            });
            if (dbNota) {
                return res.status(200).json({
                    ok: true,
                    detalles: dbNota
                });
            } else {
                return res.status(200).json({
                    ok: true,
                    detalles: 'No hay notas asociadas'
                });
            }
        } else {
            return res.status(400).json({
                ok: false,
                msg: "Necesitas mandar el id_producto del producto para ver las notas de dicho producto por el Query Parameters",
            });
        }
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }

}

export const postNotas = async (req: Request, res: Response) => {

    const { id_producto, peso, alto, ancho, largo, precioEstimado, nota } = req.body;
    try {

        //Verifica si existe. Si existe lo inserta, sino, lo actualiza
        const dbNota = await NotasProductos.findOne({
            where: {
                id_producto,
            }
        });

        // Si no existe entonces lo inserta
        if (!dbNota) {
            // crear nota en el modelo
            const dbNota = NotasProductos.build({ id_producto, peso, alto, ancho, largo, precioEstimado, nota });

            // Crear el nota en BD
            await dbNota.save();

            // Generar repuesta exitosa
            return res.status(201).json({
                ok: true,
                msg: "Nota creada satisfactoriamente"
            });
        }
        // Lo actualiza
        else {
            dbNota.update({ id_producto, peso, alto, ancho, largo, precioEstimado, nota },
                {
                    where: {
                        id_producto,
                    }
                })
            return res.status(201).json({
                ok: true,
                msg: "Nota actualizada satisfactoriamente"
            });
        }

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: "Por favor hable con el administrador",
        });
    }

}