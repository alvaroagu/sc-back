import { Router } from "express";
import { actualizarProducto, cargarProductosByExcelTienda, deleteProducto, descargarProductosToExcel, descargarProductosToExcelClient, getProductoById, getProductoBySearch, getProductos, getProductosByTienda, getProductosSinFoto } from "../controllers/producto";
import { uploads } from "../helpers/uploads";

// /api/productos

const router = Router();

router.get('/', getProductos)

router.get('/tienda', getProductosByTienda)

router.get('/productoSinFotos', getProductosSinFoto)

router.get('/search', getProductoBySearch)

router.put('/deleteProducto', deleteProducto)

router.get('/downloadExcel', descargarProductosToExcel)

router.get('/downloadExcelClient', descargarProductosToExcelClient)

// router.post('/actualizar_producto', uploads.array("files"), cargarProductosByExcel)

// router.post('/cargar_producto', uploads.array("files"), cargarProductosByExcel)

router.post('/cargar_producto_tienda', uploads.array("files"), cargarProductosByExcelTienda)

router.put('/:id/actualizar', actualizarProducto)

router.get('/:id', getProductoById)

export default router;
