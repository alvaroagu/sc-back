import { Router } from "express";
import multer from "multer";
import { getFotoComprobante, getFotos, postImagenVentas } from "../controllers/foto_comprobante_pago";

const router = Router();

// Configurar multer para manejar la subida de archivos con filtro para .jpeg y .jpg
const storage = multer.diskStorage({
  destination: 'uploads/comprobantes'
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

//   /api/foto_comprobante

router.get('/:idVenta', getFotos);
router.get('/uploads/:nombreFoto', getFotoComprobante);
router.post('/postImagenVenta/:idVenta', upload.array("images", 5), postImagenVentas)


export default router;
