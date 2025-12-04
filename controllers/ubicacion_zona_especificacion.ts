import { Request, Response } from "express"
import ubicacionZonas from "../models/ubicacion_zonas";
import UbicacionZonaspecificacion from "../models/ubicacion_zona_especificacion";
import UbicacionEspecificacion from "../models/ubicacion_especificacion";
import Producto from "../models/producto";
import Marca from "../models/marca";
import FotoProducto from "../models/foto_producto";

export const getUbicacionZonaEspecificacion = async (req: Request, res: Response) => {

    try {
        const { idZona, idEspeficicacion } = req.params;

        // UbicacionZonaspecificacion.belongsTo(ubicacionZonas, { foreignKey: 'id_zona' })
        // UbicacionZonaspecificacion.belongsTo(UbicacionEspecificacion, { foreignKey: 'id_especificacion' })
        UbicacionZonaspecificacion.belongsTo(Producto, { foreignKey: 'id_producto' })
        Producto.belongsTo(Marca, { foreignKey: 'marca_id' })
        Producto.hasMany(FotoProducto, { foreignKey: 'producto_id' });

        // Producto.hasMany(Ubicaciones, { foreignKey: 'productoid' })

        const dbZonaEspec = await UbicacionZonaspecificacion.findAll({
            attributes: { exclude: ['id'] },
            include:
                [
                    // {
                    //     attributes: { exclude: ['id'] },
                    //     model: ubicacionZonas,
                    //     // required: true
                    // }, {
                    //     attributes: { exclude: ['id'] },
                    //     model: UbicacionEspecificacion,
                    // }, 
                    {
                        attributes: ['idproducto', 'codigo', 'nombre', 'distid', 'precio1', 'precio2'],
                        model: Producto,
                        include: [
                            {
                                attributes: ['id', 'nombre'],
                                model: Marca,
                                // required: true,
                            },
                            {
                                model: FotoProducto,
                                separate: true,
                            }
                        ]
                        // separate: true,
                    }
                ],
            where: {
                id_zona: idZona,
                id_especificacion: idEspeficicacion
            }
        });
        return res.status(200).json({
            ok: true,
            zonaEspec: dbZonaEspec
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

export const postUbicacionZonaEspecificacion = async (req: Request, res: Response) => {

    try {
        const { zona, especif, idsProducto } = req.body;


        if (idsProducto.length > 0) {

            for (let index = 0; index < idsProducto.length; index++) {

                const id_producto = idsProducto[index];
                const id_zona = zona;
                const id_especificacion = especif

                const dbZonaEspec = await UbicacionZonaspecificacion.findOne({
                    where: {
                        id_zona,
                        id_especificacion,
                        id_producto
                    }
                });

                // Si el producto existe entonces procede con el siguiente
                if (dbZonaEspec) {
                    continue;
                }

                const dbZonaEspe = await UbicacionZonaspecificacion.create({
                    id_producto,
                    id_zona,
                    id_especificacion,
                    estado: 1
                });

                // Guardar el registro en la base de datos
                await dbZonaEspe.save();

                const dbProducto = await Producto.findOne({
                    where: {
                        idProducto: id_producto,
                    }
                });

                if (dbProducto)
                    await dbProducto.update({ zona: 1 },
                        {
                            where: {
                                idProducto: id_producto,
                            }
                        })

            }

            // Generar repuesta exitosa
            return res.status(201).json({
                ok: true,
                msg: "Asignación registrada satisfactoriamente",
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
                msg: "No hay productos que guardar. Hablar con administración.",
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


export const deleteProductoZonaEspecifica = async (req: Request, res: Response) => {

    const { idZona, idEspeficicacion } = req.params;
    let dato: number[] = req.body;

    try {
        if (dato) {
            dato.forEach(async productoId => {

                const dbZonaEspec = await UbicacionZonaspecificacion.findOne({
                    where: {
                        id_zona: idZona,
                        id_especificacion: idEspeficicacion,
                        id_producto: productoId
                    }
                })

                if (dbZonaEspec) {
                    await UbicacionZonaspecificacion.destroy({
                        where: {
                            id_zona: idZona,
                            id_especificacion: idEspeficicacion,
                            id_producto: productoId
                        }
                    })
                }
                else {
                }
            });


            return res.status(200).json({
                ok: true,
                msg: "Producto eliminado exitosamente",
            });


        } else {
            return res.status(404).json({
                ok: true,
                msg: "No Hay producto seleccionado",
            });
        }
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }

    // try {
    //     ProductoMercadolibreTemp.destroy({
    //         where: {
    //             id
    //         }
    //     }).then(() => {
    //         return res.status(200).json({
    //             ok: true,
    //             msg: "Producto eliminado exitosamente",
    //         });
    //     });
    // } catch (error) {
    //     return res.status(500).json({
    //         ok: false,
    //         msg: "Hable con el administrador",
    //         errorMsg: error
    //     });
    // }
}



// // metodo para insertar productos desde la lista de producto a productosmercadolibre
// export const insertarProductosDesdeListaProducto = async (req: Request, res: Response) => {

//     interface ProductosEnVentasWeb {
//         id_producto: number;
//         precio1: string;
//         precio2: string;
//         id_usuario_ml: number;
//     }

//     let dato: ProductosEnVentasWeb[] = req.body;

//     try {
//         if (dato) {
//             dato.forEach(async producto => {
//                 // Busca en la tabla: productos_mercadolibre, si los productos existen
//                 const dbProductoml = await ProductoMercadolibre.findOne({
//                     where: {
//                         id_producto: producto.id_producto,
//                         id_usuario_ml: producto.id_usuario_ml
//                     }
//                 });

//                 if (!dbProductoml) {
//                     const dbProducto = ProductoMercadolibre.build({
//                         id_producto: producto.id_producto,
//                         precio1: producto.precio1,
//                         precio2: producto.precio2,
//                         precio1_porc: parseFloat(producto.precio2) * 0.09 + parseFloat(producto.precio2),
//                         precio2_porc: parseFloat(producto.precio2) * 0.11 + parseFloat(producto.precio2),
//                         precio3_porc: parseFloat(producto.precio2) * 0.2 + parseFloat(producto.precio2),
//                         id_usuario_ml: producto.id_usuario_ml
//                     });
//                     // Crear productos mercado libre en BD
//                     await dbProducto.save();
//                 }
//             });
//             dato = [];
//             return res.status(200).json({
//                 ok: true,
//                 msg: "Productos Cargados Correctamente"
//             });
//         }
//         return res.status(200).json({
//             ok: false,
//         });
//     } catch (error) {
//         return res.status(500).json({
//             ok: false,
//             msg: "Hable con el administrador",
//             errorMsg: error
//         });
//     }
// }