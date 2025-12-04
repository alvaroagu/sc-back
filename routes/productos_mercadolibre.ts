import { Router } from "express";
import { 
    actualizarPrecioML,
    actualizarPrecioMLArray,
    deleteAllProductoMercadoLibreTemp,
    deleteProductoMercadoLibre, deleteProductoMercadoLibreTempById, getProductosMercadoLibre, 
    getProductosMercadoLibreTemp, getUsuariosMercadoLibre, 
    insertarProductosDesdeListaProducto, 
    postProductoML,
    subirProductosML } from "../controllers/productos_mercadolibre";
import multer from "multer";

const router = Router()

const storage = multer.diskStorage({
    destination: function(req, file, callback) {
        callback(null, __dirname + "/uploads");
    },
    filename: function(req, file, callback){
        callback(null, file.originalname);
    }
});

// ruta principal: /api/productos_ml

const uploads = multer({storage: storage})

router.get('/getUsuariosML', getUsuariosMercadoLibre)

router.get('/getproductos', getProductosMercadoLibre)

router.get('/getProductosmlTemp', getProductosMercadoLibreTemp)

router.post('/getProductoML', postProductoML)

router.post('/uploads', uploads.array("files"), subirProductosML)

router.post('/postActualizarPrecio', uploads.array("files"), actualizarPrecioML)

router.post('/postActualizarPrecioArray', uploads.array("files"), actualizarPrecioMLArray)

router.post('/insertarDesdeListaProducto', insertarProductosDesdeListaProducto)

router.delete('/deleteAllProducto', deleteAllProductoMercadoLibreTemp)

router.delete('/deleteProductobyId/:id', deleteProductoMercadoLibreTempById)

router.delete('/deleteProducto', deleteProductoMercadoLibre)


export default router;