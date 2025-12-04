import { Router } from "express";
import { deleteFotoPedidoAlmacen, getFotoComprobante, getFotos, postImagenPedido } from "../controllers/foto_pedido_almacen";
import multer from "multer";

const router = Router();

// Configurar multer para manejar la subida de archivos con filtro para .jpeg y .jpg
const storage = multer.diskStorage({
    destination: 'uploads/pedidos'
});

const upload = multer({
    storage,
    fileFilter(req, file, cb: any) {
        if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/jpg') {
            cb(null, true);
        } else {
            cb(new Error('Solo se permiten archivos .jpeg y .jpg'), false);
        }
    },
});

//   /api/foto_pedido_almacen
router.get('/:idPedido', getFotos);
router.get('/uploads/:nombreFoto', getFotoComprobante);
router.post('/postImagenPedido/:idPedido', upload.array("images", 30), postImagenPedido)
router.delete('/deleteFoto/:idFoto', deleteFotoPedidoAlmacen)


export default router;
