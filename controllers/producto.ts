import { Request, Response } from 'express';
import Producto from "../models/producto";
import { leerExcel } from '../helpers/leerExcel';
import Marca from '../models/marca';
import { insertarProductoFromExcel } from '../helpers/insertarProductoFromExcel';
import Categoria from '../models/categoria';
import { escribirExcel } from '../helpers/escribirExcel';
import { ProductoExcel } from '../interfaces/producto-excel';
import FotoProducto from '../models/foto_producto';
import Ubicaciones from '../models/ubicaciones';
import sequelize, { Op } from 'sequelize';
import productoHistorialPrecio from '../models/producto_historial_precio';
import { escribirExcelCliente } from '../helpers/escribirExcelClient';
import ProductoEnlace from '../models/producto_enlace';
import ProductoTienda from '../models/producto_tienda';
import { formatDate } from '../helpers/dateUtils';

export const getProductos = async (req: Request, res: Response) => {

    try {
        //Producto.belongsTo(Categoria, { foreignKey: 'categoriaid' })
        Producto.belongsTo(Marca, { foreignKey: 'marca_id' })
        Producto.hasMany(ProductoTienda, { foreignKey: 'id_producto' })
        Producto.hasMany(FotoProducto, { foreignKey: 'producto_id' });
        Producto.hasMany(ProductoEnlace, { foreignKey: 'id_producto' })

        const { cant_prod } = req.query;

        const dbProducto = await Producto.findAll((cant_prod === undefined) ?
            {
                attributes: ['idproducto', 'codigo', 'nombre', 'distid', 'precio1', 'precio2'],
                include: [
                    {
                        attributes: ['id', 'nombre'],
                        model: Marca,
                        // required: true,
                    },
                    {
                        model: ProductoTienda,
                        // where: {
                        //     tienda: 'RRR555'
                        // }
                    },
                    {
                        model: FotoProducto,
                        separate: true,
                    },
                    {
                        model: ProductoEnlace,
                    },
                ],
                where: {
                    status: 1
                },
                order: ["idproducto"],
            }
            :
            {
                attributes: ['idproducto', 'codigo', 'nombre', 'distid', 'precio1', 'precio2'],
                include: [
                    {
                        attributes: ['id', 'nombre'],
                        model: Marca,
                        // required: true,
                    },
                    {
                        model: ProductoTienda,
                        // where: {
                        //     tienda: 'RRR555'
                        // }
                    },
                    {
                        model: FotoProducto,
                        separate: true
                    },
                    {
                        model: ProductoEnlace,
                    }
                ],
                where: {
                    status: 1
                },
                limit: Number(cant_prod)
            }
        )

        return res.status(200).json({
            productos: dbProducto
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

export const getProductosByTienda = async (req: Request, res: Response) => {

    try {
        //Producto.belongsTo(Categoria, { foreignKey: 'categoriaid' })
        Producto.belongsTo(Marca, { foreignKey: 'marca_id' })
        Producto.hasOne(ProductoTienda, { foreignKey: 'id_producto' })
        Producto.hasMany(FotoProducto, { foreignKey: 'producto_id' });
        Producto.hasMany(ProductoEnlace, { foreignKey: 'id_producto' })

        const { cant_prod, distid } = req.query;

        if (distid === undefined) {
            return res.status(400).json({
                ok: false,
                msg: "Tiene que colocar distid y especificar",
            });
        }

        const dbProducto = await Producto.findAll((cant_prod === undefined) ?
            {
                attributes: ['idproducto', 'codigo', 'nombre', 'distid', 'precio1', 'precio2'],
                include: [
                    {
                        attributes: ['id', 'nombre'],
                        model: Marca,
                        // required: true,
                    },
                    {
                        model: ProductoTienda,
                        where: {
                            tienda: distid
                        }
                    },
                    {
                        model: FotoProducto,
                        separate: true,
                    },
                    {
                        model: ProductoEnlace,
                    },
                ],
                where: {
                    status: 1
                },
                order: ["idproducto"]
            }
            :
            {
                attributes: ['idproducto', 'codigo', 'nombre', 'distid', 'precio1', 'precio2'],
                include: [
                    {
                        attributes: ['id', 'nombre'],
                        model: Marca,
                        // required: true,
                    },
                    {
                        model: ProductoTienda,
                        where: {
                            tienda: distid
                        }
                    },
                    {
                        model: ProductoTienda,
                        where: {
                            tienda: distid
                        }
                    },
                    {
                        model: FotoProducto,
                        separate: true
                    },
                    {
                        model: ProductoEnlace,
                    }
                ],
                where: {
                    status: 1
                },
                limit: Number(cant_prod)
            }
        )

        return res.status(200).json({
            productos: dbProducto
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

// Movil
export const getProductosSinFoto = async (req: Request, res: Response) => {

    try {
        Producto.belongsTo(Marca, { foreignKey: 'marca_id' })
        Producto.hasOne(ProductoTienda, { foreignKey: 'id_producto' })
        Producto.hasMany(FotoProducto, { foreignKey: 'producto_id' });
        Producto.hasMany(ProductoEnlace, { foreignKey: 'id_producto' })

        const dbProducto = await Producto.findAll(
            {
                attributes: ['idproducto', 'codigo', 'nombre', 'distid', 'precio1', 'precio2'],
                include: [
                    {
                        attributes: ['id', 'nombre'],
                        model: Marca,
                        required: true,
                    },
                    {
                        model: ProductoTienda,
                        where: {
                            tienda: 'AUTOPARTES1'
                        }
                    },
                    {
                        model: FotoProducto,
                    },
                    {
                        model: ProductoEnlace,
                    }
                ],
                where: {
                    status: 1,
                    '$foto_productos`.`producto_id$': null // Condición para obtener solo productos sin relaciones en FotoProducto
                },

                order: ["idproducto"]
            }
        )

        return res.status(200).json({
            productos: dbProducto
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


/**
 * Metodo para insertar los productos a travez de un excel con un 
 * formato predeterminado.Mirar el archivo: producto-excel.ts
 */
export const cargarProductosByExcelTienda = async (req: Request, res: Response) => {

    const { distid } = req.query;

    try {
        if (!(req.files && distid)) {
            return res.status(404).json({
                ok: false,
                msg: "Verifica si se encuentra el archivo o si se digito la tienda"
            });
        }
        
        let isUpdate:boolean = false
        const dateCreated = new Date();
        const fechaFormateada = formatDate(dateCreated);

        // 1) Leer y mapear todo el Excel a nuestro interface
        const raw: ProductoExcelWeb[] = leerExcel(req);


        // 2) Buscar en BBDD los que ya existen (por el campo "Codigo")
        const IdsExcel = raw.map(p => p.id);

        // Filtrar IDs que no sean nulos ni indefinidos
        const validIds = IdsExcel.filter(id => id !== null && id !== undefined);

        const dbProductos = await Producto.findAll({
            where: { idProducto: { [Op.in]: validIds } }
        });

        const dbIds = dbProductos.map(p => p.getDataValue("idproducto"));


        // ─── NUEVO BLOQUE: crear en Producto los IDs faltantes ───
        const missingIds = raw.filter(p =>
            p.id !== undefined && p.id !== null && !dbIds.includes(p.id)
        );

        // Si el producto no existe lo crea
        if (missingIds.length > 0) {

            // Aquí defines qué datos mínimos necesita tu modelo Producto.
            // En este ejemplo, solo rellenamos idProducto y dejamos el resto a valores por defecto.
            let ultimoId: number;

            await Promise.all(
                missingIds.map(async producto => {
                    // Busca el id de la marca en cuestion
                    const dbMarca = await Marca.findOne({
                        where: {
                            nombre: producto.marca
                        }
                    })

                    if (!dbMarca) {
                        await Marca.max('id') // Obtener el valor máximo de la columna "id"
                            .then( async (maxId) => {
                                ultimoId = Number(maxId) + 1; // Asignar el valor máximo a una variable
                                const dbMarcaInsertar = Marca.build({
                                    id: ultimoId,
                                    nombre: producto.marca,
                                    fecha: fechaFormateada
                                });
                                await dbMarcaInsertar.save();
                            })
                    }

                    // Inserta el producto
                    const dbProducto = insertarProductoFromExcel(producto,
                        fechaFormateada, (ultimoId == 0) ? dbMarca?.getDataValue("id") : ultimoId,
                        Producto)

                    // Crear productos mercado libre en BD
                    await dbProducto.save();
                }
                )
            );
        }

        // 6) Volver a cargar todos los Productos (ahora ya están todos)
        const todosLosProductos = await Producto.findAll({
            where: { idproducto: { [Op.in]: validIds } }
        });

        // 7) Buscar ProductosTienda ya existentes
        const dbProdTienda = await ProductoTienda.findAll({
            where: {
                id_producto: { [Op.in]: validIds },
                tienda: distid
            }
        });

        for (const productoExcel of raw) {

            const productoBD = dbProdTienda.find(p =>
                p.getDataValue("id_producto") === productoExcel.id &&
                p.getDataValue("tienda") === distid
            );


            if (!productoBD) continue;

            if (
                productoBD.getDataValue("precio1") !== productoExcel.precioSD ||
                productoBD.getDataValue("precio2") !== productoExcel.precioCD
            ) {
                isUpdate = true
                await productoBD.update({
                    precio1: productoExcel.precioSD,
                    precio2: productoExcel.precioCD
                });
            }
        }

        const existentes = new Set(
            dbProdTienda
                .filter(x => x.getDataValue("tienda") === distid)
                .map(x => x.getDataValue("id_producto"))
        );

        // 8) Preparar inserciones nuevas en ProductoTienda
        const nuevosEnTienda: any[] = [];

        for (const prod of todosLosProductos) {

            const idP = prod.getDataValue("idproducto");

            if (existentes.has(idP)) continue;

            // Obtener del Excel el objeto completo
            const excelItem = raw.find(p => p.id === idP)!;

            // console.log(excelItem);

            console.log("Entro a insertar producto tienda");
            nuevosEnTienda.push(await ProductoTienda.create({
                id_producto: excelItem.id,
                tienda: distid,
                precio1: excelItem.precioSD,
                precio2: excelItem.precioCD,
                activo: '1',
                datecreated: fechaFormateada
            }));

        }

        // 9) Responder
        if (nuevosEnTienda.length > 0 || isUpdate === true) {
            return res.status(201).json({
                ok: true,
                msg: "Productos fueron actualizados correctamente",
                creadosEnTienda: nuevosEnTienda,
            });
        } else {
            return res.status(404).json({
                ok: false,
                msg: "Estos productos ya están en la BBDD de la tienda"
            });
        }

    } catch (error) {
        console.error(error);
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
};

export const getProductoById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;

        //Producto.belongsTo(Categoria, { foreignKey: 'categoriaid' })
        Producto.belongsTo(Marca, { foreignKey: 'marca_id' })
        Producto.hasMany(FotoProducto, { foreignKey: 'producto_id' });
        Producto.hasMany(Ubicaciones, { foreignKey: 'productoid' })

        const dbProducto = await Producto.findAll(
            {
                attributes: ['idproducto', 'codigo', 'nombre', 'distid', 'precio1', 'precio2'],
                include: [
                    {
                        attributes: ['id', 'nombre'],
                        model: Marca,
                        // required: true,
                    },
                    {
                        model: FotoProducto,
                    },
                    {
                        model: Ubicaciones
                    }
                ],
                where: {
                    idproducto: id
                },
                order: ["idproducto"],
            });

        return res.status(200).json({
            ok: true,
            productos: dbProducto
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

export const actualizarProducto = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        let dato: any = req.body;
        const precio: number = Number(dato["precio"]);

        if (dato["marca"] !== '') {

            //Variable tipo datetime para capturar la fecha de creacion
            const datecreated = new Date();
            let ultimoId = 0;

            // Busca el id de la marca en cuestion
            const dbMarca = await Marca.findOne({
                where: {
                    nombre: dato["marca"].toUpperCase()
                }
            })

            if (!dbMarca) {
                await Marca.max('id') // Obtener el valor máximo de la columna "id"
                    .then(async (maxId) => {
                        ultimoId = Number(maxId) + 1; // Asignar el valor máximo a una variable
                        const dbMarcaInsertar = Marca.build({
                            id: ultimoId,
                            nombre: dato["marca"].toUpperCase(),
                            fecha: datecreated
                        });
                        await dbMarcaInsertar.save();
                    })
            }

            // Si existe entonces lo actualiza en la tabla productos_mercadolibre_temp 
            const dbProducto = await Producto.update({
                nombre: dato["descrip"].toUpperCase(),
                codigo: dato["codigo"].toUpperCase(),
                marca_id: (ultimoId == 0) ? dbMarca?.getDataValue("id") : ultimoId,
                precio2: precio,
            },
                { where: { idproducto: id } }
            )
            return res.status(200).json({
                ok: true,
            });

        } else {
            // Si existe entonces lo actualiza en la tabla productos_mercadolibre_temp 
            const dbProducto = await Producto.update({
                nombre: dato["descrip"].toUpperCase(),
                codigo: dato["codigo"].toUpperCase(),
                precio2: precio,
            },
                { where: { idproducto: id } }
            )
            return res.status(200).json({
                ok: true,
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

export const getProductoBySearch = async (req: Request, res: Response) => {
    const { descripcion, codigo } = req.query;
    try {
        const whereClause: any = {};
        if (descripcion) {
            whereClause.nombre = { [sequelize.Op.like]: `%${descripcion}%` };
        }

        if (codigo) {
            whereClause.codigo = { [sequelize.Op.like]: `%${codigo}%` };
        }

        Producto.belongsTo(Marca, { foreignKey: 'marca_id' })
        Producto.hasMany(FotoProducto, { foreignKey: 'producto_id' });
        Producto.hasMany(Ubicaciones, { foreignKey: 'productoid' })

        const dbProducto = await Producto.findAll(
            {
                attributes: ['idproducto', 'codigo', 'nombre', 'distid', 'precio1', 'precio2'],
                include: [
                    {
                        attributes: ['id', 'nombre'],
                        model: Marca,
                        required: true,
                    },
                    {
                        model: FotoProducto,
                    },
                    {
                        model: Ubicaciones
                    }
                ],
                where: whereClause,

                order: ["idproducto"],
            });

        return res.status(200).json({
            ok: true,
            productos: dbProducto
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

export const deleteProducto = async (req: Request, res: Response) => {

    let dato: number[] = req.body;
    // console.log(req.body);
    // console.log("Pasa por aquí");
    try {
        if (dato) {
            dato.forEach(async productoId => {
                try {
                    Producto.destroy({
                        where: {
                            idproducto: productoId
                        }
                    });
                } catch (error) {
                    return res.status(500).json({
                        ok: false,
                        msg: "Hable con el administrador",
                        errorMsg: error
                    });
                }
            });
            return res.status(200).json({
                ok: true,
                msg: "Productos eliminados"
            });
        }
        return res.status(200).json({
            ok: false,
        });
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}


// /**
//  * Metodo para insertar los productos a travez de un excel con un 
//  * formato predeterminado.Mirar el archivo: producto-excel.ts
//  */
// export const cargarProductosByExcel = async (req: Request, res: Response) => {
//     let dataExcel: ProductoExcel[] = [];
//     let ultimoId = 0;
//     try {

//         if (req.files) {

//             //Variable tipo datetime para capturar la fecha de creacion
//             const datecreated = new Date();

//             //Asignar el excel a la variable dateExcel
//             dataExcel = leerExcel(req);

//             // Leyendo el arreglo
//             for (let i = 0; i < dataExcel.length; i++) {

//                 // Busca en la tabla: producto, si los productos existen
//                 const dbProducto = await Producto.findOne({
//                     where: {
//                         codigo: dataExcel[i].Codigo
//                     }
//                 });

//                 // Si el producto no existe en la tabla producto lo inserta
//                 if (!dbProducto) {

//                     // Busca el id de la marca en cuestion
//                     const dbMarca = await Marca.findOne({
//                         where: {
//                             nombre: dataExcel[i].Marca
//                         }
//                     })

//                     if (!dbMarca) {
//                         await Marca.max('id') // Obtener el valor máximo de la columna "id"
//                             .then(async (maxId) => {
//                                 ultimoId = Number(maxId) + 1; // Asignar el valor máximo a una variable
//                                 const dbMarcaInsertar = Marca.build({
//                                     id: ultimoId,
//                                     nombre: dataExcel[i].Marca,
//                                     fecha: datecreated
//                                 });
//                                 await dbMarcaInsertar.save();
//                             })
//                     }

//                     // // Busca el id de la categoria en cuestion
//                     // const dbCategoria = await Categoria.findOne({
//                     //     where: {
//                     //         nombre: dataExcel[i].Categoria
//                     //     }
//                     // })

//                     // Inserta el producto
//                     const dbProducto = insertarProductoFromExcel(dataExcel[i],
//                         datecreated, (ultimoId == 0) ? dbMarca?.getDataValue("id") : ultimoId,
//                         Producto)

//                     // Crear productos mercado libre en BD
//                     await dbProducto.save();
//                 }
//                 // Si el producto existe entonces verifica si ha cambiado algun valor y lo actualiza
//                 else {
//                     if (dbProducto?.getDataValue("nombre") == dataExcel[i].Nombre &&
//                         dbProducto?.getDataValue("codigo") == dataExcel[i].Codigo &&
//                         dbProducto?.getDataValue("precio2") == dataExcel[i].Precio2) {
//                         continue;
//                     }
//                     else {

//                         const dbProductoHistorialPrecio = await productoHistorialPrecio.create({
//                             id_producto: dbProducto?.getDataValue("idproducto"),
//                             precio_viejo: dbProducto?.getDataValue("precio2"),
//                             fecha_cambio: new Date(),
//                         });

//                         // Guardar el registro en la base de datos
//                         await dbProductoHistorialPrecio.save();

//                         // Si existe entonces lo actualiza en la tabla producto                  
//                         dbProducto.update({
//                             // nombre: dataExcel[i].Nombre,
//                             // codigo: dataExcel[i].Codigo,
//                             precio2: dataExcel[i].Precio2,
//                         },
//                             { where: { codigo: dbProducto.getDataValue("codigo") } }
//                         )
//                     }
//                 }

//             }

//             return res.status(201).json({
//                 ok: true,
//                 msg: "Productos fue actualizado correctamente"
//             });
//         }

//     } catch (error) {
//         console.log(error);
//         return res.status(500).json({
//             ok: false,
//             msg: "Hable con el administrador",
//             errorMsg: error
//         });
//     }
// }

export const descargarProductosToExcel = async (req: Request, res: Response) => {

    const { distid } = req.query;

    try {
        // Producto.belongsTo(Categoria, { foreignKey: 'categoriaid' })
        ProductoTienda.belongsTo(Producto, { foreignKey: 'id_producto' })
        Producto.belongsTo(Marca, { foreignKey: 'marca_id' })

        const dbProducto = await ProductoTienda.findAll(
            {
                // attributes: { exclude: ['producto_id', 'ventas_web_id',] },
                include: [
                    {
                        attributes: ['idproducto', 'codigo', 'nombre', 'distid', 'precio1', 'precio2'],
                        model: Producto,
                        required: true,
                        include: [
                            {
                                model: Marca,
                            }
                        ]
                    },
                ],
                where: {
                    tienda: distid,
                },
                order: ["id_producto"],
            });

        escribirExcel(dbProducto, res);

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}

export const descargarProductosToExcelClient = async (req: Request, res: Response) => {

    try {
        Producto.belongsTo(Categoria, { foreignKey: 'categoriaid' })
        Producto.belongsTo(Marca, { foreignKey: 'marca_id' })

        const dbProducto = await Producto.findAll(
            {
                attributes: ['idproducto', 'codigo', 'nombre', 'distid', 'precio1', 'precio2'],
                include: [
                    {
                        attributes: ['id', 'nombre'],
                        model: Marca,
                        required: true,
                    },
                    {
                        model: Categoria,
                        required: true,
                    },
                ],
                order: ["idproducto"]
            })

        escribirExcelCliente(dbProducto, res);

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}