import { Request, Response } from "express"
import VentasWeb from "../models/ventas_web"
import UsuariosMercadoLibre from "../models/usuarios_mercadolibre"
import { Op, Sequelize } from "sequelize"
import TiendasWeb from "../models/tiendas_web"
import FormasDePago from '../models/formas_de_pagos';
import ItemsVentasWeb from "../models/items_ventas_web"

export const getVentas = async (req: Request, res: Response) => {

    const { usuario } = req.query;

    try {
        if (!usuario) {
            VentasWeb.belongsTo(UsuariosMercadoLibre, { foreignKey: 'usuario_ml_id' })
            VentasWeb.belongsTo(TiendasWeb, { foreignKey: 'tienda_web_id' })
            VentasWeb.belongsTo(FormasDePago, { foreignKey: 'forma_de_pago_id' })
            const dbVentasWeb = await VentasWeb.findAll(
                {
                    attributes: { exclude: ['usuario_ml_id', 'tienda_web_id', 'forma_de_pago_id',] },
                    include: [
                        {
                            model: UsuariosMercadoLibre,
                            required: true,
                        },
                        {
                            model: TiendasWeb,
                            required: true,
                        },
                        {
                            model: FormasDePago,
                            required: true,
                        },
                    ],
                    where: {
                        estado: 1
                    },
                    order: [
                        ["id", "DESC"]
                    ]
                });

            return res.status(201).json({
                ok: true,
                ventas: dbVentasWeb
            });
        } else {
            const dbUserML = await UsuariosMercadoLibre.findOne({ where: { id_empleado: usuario } });

            VentasWeb.belongsTo(UsuariosMercadoLibre, { foreignKey: 'usuario_ml_id' })
            VentasWeb.belongsTo(TiendasWeb, { foreignKey: 'tienda_web_id' })
            VentasWeb.belongsTo(FormasDePago, { foreignKey: 'forma_de_pago_id' })
            const dbVentasWeb = await VentasWeb.findAll(
                {
                    attributes: { exclude: ['usuario_ml_id', 'tienda_web_id', 'forma_de_pago_id',] },
                    include: [
                        {
                            model: UsuariosMercadoLibre,
                            required: true,
                        },
                        {
                            model: TiendasWeb,
                            required: true,
                        },
                        {
                            model: FormasDePago,
                            required: true,
                        },
                    ],
                    where: {
                        usuario_ml_id: dbUserML?.getDataValue("id"),
                        estado: 1
                    },
                    order: [
                        ["id", "DESC"]
                    ]

                });

            return res.status(201).json({
                ok: true,
                ventas: dbVentasWeb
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


export const getVentasPorFecha = async (req: Request, res: Response) => {

    // const fechaActual = new Date();
    // // para que retorne la fecha correcta que es la de venezuela en este caso
    // fechaActual.setHours(fechaActual.getHours() - 4);
    // const fechaInicio = new Date(fechaActual.getFullYear(), fechaActual.getMonth(), fechaActual.getDate(), 0, 0, 0);
    // const fechaFin = new Date(fechaActual.getFullYear(), fechaActual.getMonth(), fechaActual.getDate(), 23, 59, 59);

    // const fechaInicioString = fechaInicio.toISOString().slice(0, 19).replace('T', ' ');
    // const fechaFinString = fechaFin.toISOString().slice(0, 19).replace('T', ' ');

    const { mes, anio } = req.query;

    try {
        VentasWeb.belongsTo(UsuariosMercadoLibre, { foreignKey: 'usuario_ml_id' })
        VentasWeb.belongsTo(TiendasWeb, { foreignKey: 'tienda_web_id' })
        VentasWeb.belongsTo(FormasDePago, { foreignKey: 'forma_de_pago_id' })
        const dbVentasWeb = await VentasWeb.findAll(
            {
                attributes: { exclude: ['usuario_ml_id', 'tienda_web_id', 'forma_de_pago_id',] },
                include: [
                    {
                        model: UsuariosMercadoLibre,
                        required: true,
                    },
                    {
                        model: TiendasWeb,
                        required: true,
                    },
                    {
                        model: FormasDePago,
                        required: true,
                    },
                ],
                where: {
                    estado: 1,
                    [Op.and]: [
                        Sequelize.where(Sequelize.fn('MONTH', Sequelize.col('fecha_venta')), mes),
                        Sequelize.where(Sequelize.fn('YEAR', Sequelize.col('fecha_venta')), anio),
                    ],
                },
                order: [
                    ["id", "DESC"]
                ]
            });

        return res.status(201).json({
            ok: true,
            ventas: dbVentasWeb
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

export const postVentas = async (req: Request, res: Response) => {

    try {
        const { usuario_ml_id, nombre_cliente, telefono, pago, tienda, items } = req.body;

        const fechaActual = new Date();

        // para que retorne la fecha correcta que es la de venezuela en este caso
        fechaActual.setHours(fechaActual.getHours() - 4);


        if (usuario_ml_id) {
            const dbVenta = await VentasWeb.create({
                usuario_ml_id,
                tienda_web_id: tienda,
                forma_de_pago_id: pago,
                nombre_cliente: nombre_cliente.toUpperCase(),
                telefono: telefono,
                fecha_venta: fechaActual,
                estado: 1
            });

            // Guardar el registro en la base de datos
            await dbVenta.save();


            // Obtener el ID del registro insertado
            const ventas_web_id = (dbVenta as any).null;

            for (let index = 0; index < items.length; index++) {
                const producto_id = items[index].producto_id;
                const cantidad_vendida = items[index].cantidad;
                const precio2 = items[index].precio2;
                const precio_porc = items[index].precio_porc;
                const precio2_porc = items[index].precio2_porc

                const dbVenta = await ItemsVentasWeb.create({
                    producto_id,
                    ventas_web_id,
                    cantidad_vendida,
                    fecha_venta: fechaActual,
                    estado: 1,
                    precio2,
                    precio_porc,
                    precio2_porc
                });

                // Guardar el registro en la base de datos
                await dbVenta.save();
            }

            // Generar repuesta exitosa
            return res.status(201).json({
                ok: true,
                msg: "Venta registrada satisfactoriamente",
            });
            //Si el producto existe entonces lo actualiza
            //} else {
            //     let cantidad_actual: number = cantidad_vendida + dbVentas.getDataValue("cantidad_vendida");
            //     dbVentas.update({ cantidad_vendida: cantidad_actual },
            //         {
            //             where: {
            //                 producto_id,
            //                 usuario_ml_id,
            //                 fecha_venta: {
            //                     [Op.between]: [fechaInicioString, fechaFinString]
            //                 }
            //             }
            //         })
            //     return res.status(201).json({
            //         ok: true,
            //         msg: "Venta actualizada satisfactoriamente"
            //     });
            // }
        } else {
            return res.status(401).json({
                ok: false,
                msg: "Necesita mandar el id del producto, junto al id del usuario mercadolibre",
            });
        }


    } catch (error) {
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}


export const deleteVentas = async (req: Request, res: Response) => {

    const { id } = req.query;

    try {
        VentasWeb.update(
            { estado: 0, },
            { where: { id } })
            .then(async () => {
                await ItemsVentasWeb.update(
                    { estado: 0 },
                    { where: { ventas_web_id: id } }
                );
                return res.status(200).json({ ok: true, msg: "Producto eliminado exitosamente", });
            });
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}