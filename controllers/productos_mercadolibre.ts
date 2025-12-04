import { Request, Response } from "express"
import ProductoMercadolibre from "../models/productos_mercadolibre";
import Marca from "../models/marca";
import Empleado from "../models/empleado";
import UsuariosMercadoLibre from '../models/usuarios_mercadolibre';
import ProductoMercadolibreTemp from '../models/productos_mercadolibre_temp';
import { Excel } from '../interfaces/interfaces';
import { leerExcel } from "../helpers/leerExcel";
import { Model, ModelStatic } from "sequelize";
import Producto from "../models/producto";
import FotoProducto from "../models/foto_producto";


const insertarProductoFromExcel = (dataExcel: Excel, marca: number, usuario_ml: number, modelo: ModelStatic<Model<any, any>>) => {
    return modelo.build({
        id_marca: marca || 0,
        id_producto: dataExcel["Cambiar Precio"] || 0,
        codigo: dataExcel.__EMPTY || "",
        nombre: dataExcel.__EMPTY_1 || "",
        precio1: dataExcel.__EMPTY_10 || 0.00,
        precio2: dataExcel.__EMPTY_11 || 0.00,
        precio1_porc: dataExcel.__EMPTY_11 * 0.09 + dataExcel.__EMPTY_11 || 0.00,
        precio2_porc: dataExcel.__EMPTY_11 * 0.11 + dataExcel.__EMPTY_11 || 0.00,
        id_usuario_ml: usuario_ml
    });
}

export const getProductosMercadoLibre = async (req: Request, res: Response) => {

    const { userId } = req.query;

    ProductoMercadolibre.belongsTo(Producto, { foreignKey: 'id_producto' });
    Producto.belongsTo(Marca, { foreignKey: 'marca_id' });

    try {
        const dbProduct = await ProductoMercadolibre.findAll({
            attributes: { exclude: ['id_usuario_ml'] },
            include: [
                {
                    attributes: ['nombre', 'codigo'],
                    model: Producto,
                    include: [
                        {
                            attributes: ['id', 'nombre'],
                            model: Marca,
                            required: true
                        },

                    ],
                    required: true
                },
            ],
            where: {
                id_usuario_ml: userId
            },
            order: ["id_producto"]
        })

        return res.status(200).json({
            ok: true,
            productosml: dbProduct
        });
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}

export const getProductosMercadoLibreTemp = async (req: Request, res: Response) => {

    const { userId } = req.query;

    ProductoMercadolibreTemp.belongsTo(Producto, { foreignKey: 'id_producto' });
    Producto.belongsTo(Marca, { foreignKey: 'marca_id' });

    try {
        const dbProduct = await ProductoMercadolibreTemp.findAll({
            attributes: { exclude: ['id_usuario_ml'] },
            include: [{
                attributes: ['nombre', 'codigo'],
                model: Producto,
                include: [
                    {
                        attributes: ['id', 'nombre'],
                        model: Marca,
                        required: true
                    },
                ],
                required: true
            }],
            where: {
                id_usuario_ml: userId
            }
        })

        return res.status(200).json({
            ok: true,
            productosml: dbProduct
        });
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}

export const actualizarPrecioML = async (req: Request, res: Response) => {
    let dataExcel: Excel[] = [];

    const { usuario_ml } = req.query;
    try {
        if (req.files && usuario_ml) {

            //Asigna el excel a la variable dateExcel
            dataExcel = leerExcel(req);

            // Leyendo el arreglo con la informacion del archivo del excel
            for (let i = 1; i < dataExcel.length; i++) {

                let precio2_: string = (Math.floor(dataExcel[i].__EMPTY_11 * 100) / 100).toFixed(1).replace('.', ',')
                let precio: number = parseFloat(precio2_.replace(",", "."));

                // Busca en la tabla: productos_mercadolibre, si los productos existen
                const dbProducto = await ProductoMercadolibre.findOne({
                    where: {
                        id_producto: dataExcel[i]["Cambiar Precio"],
                        id_usuario_ml: usuario_ml
                    }
                });

                // si el producto existe en la tabla productos_mercadolibre y le han cambiado el precio
                if (dbProducto && dbProducto?.getDataValue("precio2") != precio) {

                    // Que haga una consulta a la tabla productos_mercadolibre_temp
                    const dbProductoTemp = await ProductoMercadolibreTemp.findOne({
                        where: {
                            id_producto: dataExcel[i]["Cambiar Precio"],
                            id_usuario_ml: usuario_ml
                        }
                    });

                    // si el producto no existe en la tabla productos_mercadolibre_temp
                    if (!dbProductoTemp) {
                        // Inserta el producto en la tabla productos_mercadolibre_temp
                        // const dbProductoTemp = insertarProductoFromExcel(dataExcel[i], dbMarca?.getDataValue("id"), Number(usuario_ml), ProductoMercadolibreTemp)
                        const dbProductoTemp = ProductoMercadolibreTemp.build({
                            id_producto: dataExcel[i]["Cambiar Precio"] || 0,
                            precio1: dataExcel[i].__EMPTY_10 || 0.00,
                            precio2: precio || 0.00,
                            precio1_porc: precio * 0.09 + precio || 0.00,
                            precio2_porc: precio * 0.11 + precio || 0.00,
                            precio3_porc: precio * 0.2 + precio || 0.00,
                            id_usuario_ml: usuario_ml
                        });

                        // Crear productos mercado libre en BD
                        await dbProductoTemp.save();
                    } else {

                        // Si existe entonces lo actualiza en la tabla productos_mercadolibre_temp 
                        dbProductoTemp.update({
                            precio2: precio,
                            precio1_porc: precio * 0.09 + precio,
                            precio2_porc: precio * 0.11 + precio,
                            precio3_porc: precio * 0.2 + precio,
                        },
                            { where: { id: dbProductoTemp.getDataValue("id") } }
                        )
                    }
                } else {
                    //Si el prducto existe pero no le han cambiado el precio entonces no hace nada
                    continue;
                }
            }

            return res.status(201).json({
                ok: true,
                msg: "Los precios de este usuario fueron cambiados"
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

export const actualizarPrecioMLArray = async (req: Request, res: Response) => {
    let dataExcel: Excel[] = [];

    const { usuarios } = req.query;
    const cadena: string = String(usuarios);
    try {

        const usuariosArray = cadena.split(',').
            filter(num => num) // Filtra elementos vacíos
            .map(num => parseInt(num, 10)); // Convierte cada elemento a número

        // console.log(usuariosArray); // [11, 16, 14, 15]

        if (req.files && usuariosArray) {

            //Asigna el excel a la variable dateExcel
            dataExcel = leerExcel(req);

            usuariosArray.map(resp => {

                dataExcel.map(async resp2 => {

                    let precio2_: string = (Math.floor(resp2.__EMPTY_11 * 100) / 100).toFixed(1).replace('.', ',')
                    let precio: number = parseFloat(precio2_.replace(",", "."));

                    // Busca en la tabla: productos_mercadolibre, si los productos existen
                    const dbProducto = await ProductoMercadolibre.findOne({
                        where: {
                            id_producto: resp2["Cambiar Precio"],
                            id_usuario_ml: resp
                        }
                    });

                    // si el producto existe en la tabla productos_mercadolibre y le han cambiado el precio
                    if (dbProducto && dbProducto?.getDataValue("precio2") != precio) {
                        // Que haga una consulta a la tabla productos_mercadolibre_temp
                        const dbProductoTemp = await ProductoMercadolibreTemp.findOne({
                            where: {
                                id_producto: resp2["Cambiar Precio"],
                                id_usuario_ml: resp
                            }
                        });

                        // si el producto no existe en la tabla productos_mercadolibre_temp
                        if (!dbProductoTemp) {
                            // Inserta el producto en la tabla productos_mercadolibre_temp
                            // const dbProductoTemp = insertarProductoFromExcel(dataExcel[i], dbMarca?.getDataValue("id"), Number(usuario_ml), ProductoMercadolibreTemp)
                            const dbProductoTemp = ProductoMercadolibreTemp.build({
                                id_producto: resp2["Cambiar Precio"] || 0,
                                precio1: resp2.__EMPTY_10 || 0.00,
                                precio2: precio || 0.00,
                                precio1_porc: precio * 0.09 + precio || 0.00,
                                precio2_porc: precio * 0.11 + precio || 0.00,
                                precio3_porc: precio * 0.2 + precio || 0.00,
                                id_usuario_ml: resp
                            });

                            // Crear productos mercado libre en BD
                            await dbProductoTemp.save();
                        } else {

                            // Si existe entonces lo actualiza en la tabla productos_mercadolibre_temp 
                           await dbProductoTemp.update({
                                precio2: precio,
                                precio1_porc: precio * 0.09 + precio,
                                precio2_porc: precio * 0.11 + precio,
                                precio3_porc: precio * 0.2 + precio,
                            },
                                { where: { id: dbProductoTemp.getDataValue("id") } }
                            )
                        }
                    } else {
                        //Si el prducto existe pero no le han cambiado el precio entonces no hace nada
                        // continue;
                        console.log("No entra al insert");
                    }
                })
            })

            return res.status(201).json({
                ok: true,
                msg: "Los precios de este usuario fueron cambiados"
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

// Esta opcion es la que usa los vendedores para subir sus productos en mercadolibre
export const subirProductosML = async (req: Request, res: Response) => {

    let dataExcel: Excel[] = [];
    const { usuario_ml } = req.query;

    try {

        if (req.files && usuario_ml) {

            //Asignar el excel a la variable dateExcel
            dataExcel = leerExcel(req);

            // Leyendo el arreglo
            for (let i = 1; i < dataExcel.length; i++) {

                // Busca en la tabla: productos_mercadolibre, si los productos existen
                const dbProducto = await ProductoMercadolibre.findOne({
                    where: {
                        id_producto: dataExcel[i]["Cambiar Precio"],
                        id_usuario_ml: usuario_ml
                    }
                });

                let precio2_: string = (Math.floor(dataExcel[i].__EMPTY_11 * 100) / 100).toFixed(1).replace('.', ',')
                let precio: number = parseFloat(precio2_.replace(",", "."));

                // Si el producto no existe en la tabla productos_mercadolibre
                if (!dbProducto) {
                    // Inserta el producto
                    // const dbProducto = insertarProductoFromExcel(dataExcel[i], dbMarca?.getDataValue("id"), Number(usuario_ml), ProductoMercadolibre)
                    const dbProducto = ProductoMercadolibre.build({
                        id_producto: dataExcel[i]["Cambiar Precio"] || 0,
                        precio1: dataExcel[i].__EMPTY_10 || 0.00,
                        precio2: precio || 0.00,
                        precio1_porc: precio * 0.09 + precio || 0.00,
                        precio2_porc: precio * 0.11 + precio || 0.00,
                        precio3_porc: precio * 0.2 + precio || 0.00,
                        id_usuario_ml: usuario_ml
                    });

                    // Crear productos mercado libre en BD
                    await dbProducto.save();
                }
                // Si el producto existe lo actualiza 
                else {
                    if (dbProducto?.getDataValue("precio2") != precio) {

                        dbProducto.update({
                            precio2: precio,
                            precio1_porc: precio * 0.09 + precio,
                            precio2_porc: precio * 0.11 + precio,
                            precio3_porc: precio * 0.2 + precio,
                        },
                            { where: { id: dbProducto.getDataValue("id") } }
                        )
                    }
                }

            }

            return res.status(201).json({
                ok: true,
                msg: "Productos de mercado libre para este usuario fue actualizado correctamente"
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

// Esto es por si el producto esta en productosMercadoLibreTemp, lo inserta a 
// ProductoMercadoLibre
export const postProductoML = async (req: Request, res: Response) => {

    interface ProductoWebsTable {
        id:           number;
        id_producto:  number;
        codigo:       string;
        nombre:       string;
        precio1:      string;
        precio2:      string;
        precio1_porc: string;
        precio2_porc: string;
        precio3_porc: string;
    }

    const { usuario_ml } = req.query;
    let dato: ProductoWebsTable[] = req.body;

    try {
        if (dato) {
            dato.forEach(async producto => {
                try {

                    const dbProductoTemp = await ProductoMercadolibreTemp.findOne({
                        where: {
                            id_producto: producto.id_producto,
                            id_usuario_ml: usuario_ml
                        }
                    });
            
                    if (dbProductoTemp) {
            
                        const dbProducto = await ProductoMercadolibre.findOne({
                            where: {
                                id_producto: producto.id_producto,
                                id_usuario_ml: usuario_ml
                            }
                        });
            
                        if (!dbProducto) {
                            const dbProducto = ProductoMercadolibre.build({
                                id_producto: dbProductoTemp.getDataValue("id_producto") || 0,
                                precio1: dbProductoTemp.getDataValue("precio1") || 0.00,
                                precio2: dbProductoTemp.getDataValue("precio2") || 0.00,
                                precio1_porc: dbProductoTemp.getDataValue("precio1_porc") || 0.00,
                                precio2_porc: dbProductoTemp.getDataValue("precio2_porc") || 0.00,
                                precio3_porc: dbProductoTemp.getDataValue("precio3_porc") || 0.00,
                                id_usuario_ml: dbProductoTemp.getDataValue("id_usuario_ml") || 0
                            });
                            // Crear productos mercado libre en BD
                            await dbProducto.save();
            
                            await ProductoMercadolibreTemp.destroy({
                                where: {
                                    id_producto: producto.id_producto,
                                    id_usuario_ml: usuario_ml
                                }
                            })

                        } else {
                            await dbProducto.update({
                                precio2: dbProductoTemp.getDataValue("precio2") || 0.00,
                                precio1_porc: dbProductoTemp.getDataValue("precio1_porc") || 0.00,
                                precio2_porc: dbProductoTemp.getDataValue("precio2_porc") || 0.00,
                                precio3_porc: dbProductoTemp.getDataValue("precio3_porc") || 0.00
                            },  
                                {
                                    where: {
                                        id_producto: producto.id_producto,
                                        id_usuario_ml: usuario_ml
                                    }
                                })
            
                            await ProductoMercadolibreTemp.destroy({
                                where: {
                                    id_producto: producto.id_producto,
                                    id_usuario_ml: usuario_ml
                                }
                            })
                        }
                    } else {
                        return res.status(400).json({
                            ok: false,
                            msg: "Este producto no existe",
                        });
                    }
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
                msg: "Productos fueron subidos correctamente"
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

export const getUsuariosMercadoLibre = async (req: Request, res: Response) => {

    const { usuario } = req.query;

    try {
        if (!usuario) {
            UsuariosMercadoLibre.belongsTo(Empleado, { foreignKey: 'id_empleado' })
            const dbUserML = await UsuariosMercadoLibre.findAll({
                attributes: { exclude: ['id_empleado'] },
                include: [{
                    attributes: ['nombre'],
                    model: Empleado,
                    required: true
                }],
            });
            return res.status(200).json({
                ok: true,
                usuarios: dbUserML
            })
        } else {
            UsuariosMercadoLibre.belongsTo(Empleado, { foreignKey: 'id_empleado' })
            const dbUserML = await UsuariosMercadoLibre.findAll({
                attributes: { exclude: ['id_empleado'] },
                include: [{
                    attributes: ['nombre'],
                    model: Empleado,
                    required: true
                }],
                where: {
                    id_empleado: usuario
                }
            });
            return res.status(200).json({
                ok: true,
                usuarios: dbUserML
            })
        }
    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}

export const deleteProductoMercadoLibre = async (req: Request, res: Response) => {

    const { id } = req.query;

    try {
        ProductoMercadolibre.destroy({
            where: {
                id: id
            }
        }).then(() => {
            return res.status(200).json({
                ok: true,
                msg: "Producto eliminado exitosamente",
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

export const deleteAllProductoMercadoLibreTemp = async (req: Request, res: Response) => {

    const { id_usuario_ml } = req.query;

    try {
        ProductoMercadolibreTemp.destroy({
            where: {
                id_usuario_ml
            }
        }).then(() => {
            return res.status(200).json({
                ok: true,
                msg: "Producto eliminado exitosamente",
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

export const deleteProductoMercadoLibreTempById = async (req: Request, res: Response) => {

    const { id } = req.params;

    try {
        ProductoMercadolibreTemp.destroy({
            where: {
                id
            }
        }).then(() => {
            return res.status(200).json({
                ok: true,
                msg: "Producto eliminado exitosamente",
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

// metodo para insertar productos desde la lista de producto a productosmercadolibre
export const insertarProductosDesdeListaProducto = async (req: Request, res: Response) => {

    interface ProductosEnVentasWeb {
        id_producto: number;
        precio1: string;
        precio2: string;
        id_usuario_ml: number;
    }

    let dato: ProductosEnVentasWeb[] = req.body;

    try {
        if (dato) {
            dato.forEach(async producto => {
                // Busca en la tabla: productos_mercadolibre, si los productos existen
                const dbProductoml = await ProductoMercadolibre.findOne({
                    where: {
                        id_producto: producto.id_producto,
                        id_usuario_ml: producto.id_usuario_ml
                    }
                });

                if (!dbProductoml) {
                    const dbProducto = ProductoMercadolibre.build({
                        id_producto: producto.id_producto,
                        precio1: producto.precio1,
                        precio2: producto.precio2,
                        precio1_porc: parseFloat(producto.precio2) * 0.09 + parseFloat(producto.precio2),
                        precio2_porc: parseFloat(producto.precio2) * 0.11 + parseFloat(producto.precio2),
                        precio3_porc: parseFloat(producto.precio2) * 0.2 + parseFloat(producto.precio2),
                        id_usuario_ml: producto.id_usuario_ml
                    });
                    // Crear productos mercado libre en BD
                    await dbProducto.save();
                }
            });
            dato = [];
            return res.status(200).json({
                ok: true,
                msg: "Productos Cargados Correctamente"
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