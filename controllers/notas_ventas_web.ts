import { Request, Response } from "express"
import NotasVentasWeb from "../models/notas_ventas_web";


export const getNotasById = async (req: Request, res: Response) => {

    const { id_ventas_web } = req.query

    try {
        if (id_ventas_web) {
            // Busca en la tabla: notas_productos_mercadolibre, la nota correspondiente al id
            const dbNota = await NotasVentasWeb.findOne({
                where: {
                    id_ventas_web,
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

    const { id_ventas_web, nota2, nota3 } = req.body;
    try {
        //Verifica si existe. Si existe lo inserta, sino, lo actualiza
        const dbNota = await NotasVentasWeb.findOne({
            where: {
                id_ventas_web,
            }
        });

        // Si no existe entonces lo inserta
        if (!dbNota) {
            // crear nota en el modelo
            const dbNota = NotasVentasWeb.build({ id_ventas_web, nota2, nota3 });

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
            dbNota.update({ id_ventas_web, nota2, nota3 },
                {
                    where: {
                        id_ventas_web,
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