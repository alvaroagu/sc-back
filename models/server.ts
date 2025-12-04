import express, {Application} from 'express';
import cors from 'cors';

import authRoutes from '../routes/auth';
import productosRoutes from '../routes/producto';
import productosMercadoLibreRoutes from '../routes/productos_mercadolibre'
import notasproductosRoutes from '../routes/notas_productos'
import notasVentasWeb from '../routes/notas_ventas_web'
import ventasWeb from '../routes/ventas_web'
import itemsVentasWeb from '../routes/items_ventas_web'
import formasPagos from '../routes/formas_de_pagos'
import tiendasWeb from '../routes/tiendas_web'
import ubicacionEspecificacion from '../routes/ubicacion_especificacion'
import ubicacionZonas from '../routes/ubicacion_zonas'
import ubicacionZonasEspecificacion from '../routes/ubicacion_zona_especificacion'
import fotoComprobante from '../routes/foto_comprobante_pago'
import pedidoAlmacen from '../routes/pedido_almacen'
import fotoPedidoAlmacen from '../routes/foto_pedido_almacen'
import fotoUbicacion from '../routes/foto_ubicacion'
import ubicaciones from '../routes/ubicaciones'
import fotoProducto from '../routes/foto_producto';
import fotoProductoVenta from '../routes/foto_producto_venta';
import direccionHabladorPedido from '../routes/direccion_hablador_pedido';
import habladorPedidoInfo from '../routes/hablador_pedido_info';
import empleado from '../routes/empleado';
import almacenista from '../routes/almacenista'
import productoHistorialPrecio from '../routes/producto_historial_precio';
import productoEnlace from '../routes/producto_enlace';
import inicioRoutes from '../routes/inicio';

import db from '../database/connection';

class Server{

    private app: Application;
    private port: String;
    private apiPaths = {
        auth: '/api/auth',
        productos:"/api/productos",
        productosMercadoLibre: '/api/productos_ml',
        notasProducto: '/api/notas',
        notasVentasWeb: '/api/notas_web',
        ventasWeb: '/api/ventas_web',
        itemsVentasWeb:'/api/items_ventas_web',
        formasPagos:'/api/formas_de_pago',
        tiendasWeb:'/api/tiendas_web',
        ubicacionEspecificacion:'/api/ubicacion_especificacion',
        ubicacionZonas:'/api/ubicacion_zonas',
        ubicacionZonasEspecificacion:'/api/ubicacion_zonas_especificacion',
        fotoComprobante:'/api/foto_comprobante',
        pedidoAlmacen: '/api/pedido_almacen',
        fotoPedidoAlmacen: '/api/foto_pedido_almacen',
        ubicaciones: '/api/ubicaciones',
        fotoProducto: '/api/foto_producto',
        fotoProductoVenta: '/api/foto_producto_venta',
        fotoUbicacion: '/api/foto_ubicacion',
        direccionHabladorPedido: '/api/direccion_hablador_pedido',
        habladorPedidoInfo: '/api/hablador_pedido_info',
        empleado: '/api/empleado',
        almacenista: '/api/almacenista',
        productoHistorialPrecio: '/api/producto_historial_precio',
        productoEnlace: '/api/producto_enlace',
        inicio: '/api/'
    }

    constructor(){
        this.app = express();
        this.port = process.env.PORT || '8000';

        // Metodos iniciales
        this.dbConnection();
        this.middlewares();
        this.routes();
    }

    async dbConnection(){
        try{
            await db.authenticate();
            console.log('Database online');
        }catch(error){
            console.log(error);
        }
    }

    routes() {
        this.app.use(this.apiPaths.auth, authRoutes)
        this.app.use(this.apiPaths.productos, productosRoutes)
        this.app.use(this.apiPaths.productosMercadoLibre, productosMercadoLibreRoutes)
        this.app.use(this.apiPaths.notasProducto, notasproductosRoutes)
        this.app.use(this.apiPaths.notasVentasWeb, notasVentasWeb)
        this.app.use(this.apiPaths.ventasWeb, ventasWeb)
        this.app.use(this.apiPaths.itemsVentasWeb, itemsVentasWeb)
        this.app.use(this.apiPaths.formasPagos, formasPagos)
        this.app.use(this.apiPaths.tiendasWeb, tiendasWeb)
        this.app.use(this.apiPaths.ubicacionEspecificacion, ubicacionEspecificacion)
        this.app.use(this.apiPaths.ubicacionZonas, ubicacionZonas)
        this.app.use(this.apiPaths.ubicacionZonasEspecificacion, ubicacionZonasEspecificacion)
        this.app.use(this.apiPaths.fotoComprobante, fotoComprobante)
        this.app.use(this.apiPaths.pedidoAlmacen, pedidoAlmacen)
        this.app.use(this.apiPaths.fotoPedidoAlmacen, fotoPedidoAlmacen)
        this.app.use(this.apiPaths.fotoUbicacion, fotoUbicacion)
        this.app.use(this.apiPaths.ubicaciones, ubicaciones)
        this.app.use(this.apiPaths.fotoProducto, fotoProducto)
        this.app.use(this.apiPaths.fotoProductoVenta, fotoProductoVenta)
        this.app.use(this.apiPaths.direccionHabladorPedido, direccionHabladorPedido)
        this.app.use(this.apiPaths.habladorPedidoInfo, habladorPedidoInfo)
        this.app.use(this.apiPaths.empleado, empleado)
        this.app.use(this.apiPaths.almacenista, almacenista)
        this.app.use(this.apiPaths.productoHistorialPrecio, productoHistorialPrecio)
        this.app.use(this.apiPaths.productoEnlace, productoEnlace)
        this.app.use(this.apiPaths.inicio, inicioRoutes)
    }

    middlewares(){
        //CORS
        this.app.use( cors() );
        
        //Lectura del Body
        this.app.use(express.json({limit:'10mb'}));

        //Carpeta pública
        this.app.use(express.static('public'));
    }

    listen(){
        this.app.listen(this.port, ()=>{
            // console.log("Servidor activo");
        });
    }
}

export default Server;