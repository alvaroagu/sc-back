import { Router } from "express";
import { getPedidoAlmacen, postPedidoAlmacen } from "../controllers/pedido_almacen";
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

router.get('/', getPedidoAlmacen)
router.post('/postPedidoAlmacen', upload.array("images", 30), postPedidoAlmacen)

export default router;
