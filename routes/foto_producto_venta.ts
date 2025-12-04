import { Router } from "express";
import multer from "multer";
import { getFotoProductoVenta, getFotosProductoVenta, postFotoProductoVenta } from "../controllers/foto_producto_ventas";

const router = Router();

// Configurar multer para manejar la subida de archivos con filtro para .jpeg y .jpg
const storage = multer.diskStorage({
  destination: 'uploads/productoVenta'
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
  limits: { fileSize: 1024 * 1024 * 5 }, // Limitar tamaño de archivo a 5MB
});

//   /api/foto_producto_venta

router.get('/:idVenta', getFotosProductoVenta);
router.get('/uploads/:nombreFoto', getFotoProductoVenta);
router.post('/postImagenProductoVenta/:idVenta', upload.array("images", 5), postFotoProductoVenta)


export default router;
