import { Request, Response } from "express"
import ItemsVentasWeb from "../models/items_ventas_web";
import Producto from "../models/producto";
import Marca from "../models/marca";

export const getItemsVentas = async (req: Request, res: Response) => {

    try {
        ItemsVentasWeb.belongsTo(Producto, { foreignKey: 'producto_id' })
        Producto.belongsTo(Marca, { foreignKey: 'marca_id' })

        const dbVentasWeb = await ItemsVentasWeb.findAll(
            {
                attributes: { exclude: ['producto_id', 'ventas_web_id',] },
                include: [
                    {
                        attributes: ['idproducto', 'codigo', 'nombre', 'distid', 'precio1', 'precio2'],
                        model: Producto,
                        required: true,
                        include: [
                            {
                                model: Marca
                            }
                        ]
                    },
                ],
                where: {
                    estado: 1,
                }
                //order: ["idproducto"]
            });

        return res.status(200).json({
            ok: true,
            ventas: dbVentasWeb
        });
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}

export const getItemsVentasById = async (req: Request, res: Response) => {

    const { ventas_web_id } = req.query;

    try {
        ItemsVentasWeb.belongsTo(Producto, { foreignKey: 'producto_id' })
        Producto.belongsTo(Marca, { foreignKey: 'marca_id' })

        const dbItemsVentasWeb = await ItemsVentasWeb.findAll(
            {
                attributes: { exclude: ['producto_id', 'ventas_web_id',] },
                include: [
                    {
                        attributes: ['idproducto', 'codigo', 'nombre', 'distid', 'precio1', 'precio2'],
                        model: Producto,
                        required: true,
                        include: [
                            {
                                model: Marca
                            }
                        ]
                    },
                ],
                where: {
                    estado: 1,
                    ventas_web_id
                }
                //order: ["idproducto"]
            });

        return res.status(200).json({
            ok: true,
            itemsVentas: dbItemsVentasWeb
        });
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}


export const updateItem = async (req: Request, res: Response) => {

    const { id } = req.query;
    const { estado_venta } = req.body;
    try {

        //Verifica si existe. Si existe lo inserta, sino, lo actualiza
        const dbItem = await ItemsVentasWeb.findOne({
            where: {
                id,
            }
        });
        if (dbItem) {
            dbItem.update({ estado_venta },
                {
                    where: {
                        id,
                    }
                })
        }
        return res.status(201).json({
            ok: true,
            msg: "Item actualizada satisfactoriamente"
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: "Por favor hable con el administrador",
        });
    }
}