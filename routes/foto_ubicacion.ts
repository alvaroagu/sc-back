import { Router } from "express";
import multer from "multer";
import { deleteFotoProducto, getFotosUbicacion, getFotoUbicacion, postImagenUbicacion } from "../controllers/foto_ubicacion";

const router = Router();

// Configurar multer para manejar la subida de archivos con filtro para .jpeg y .jpg
const storage = multer.diskStorage({
  destination: 'uploads/ubicaciones'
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

//   /api/foto_ubicacion

router.get('/uploads/:nombreFoto', getFotoUbicacion);
router.post('/postImagenUbicacion/:idzona/:idespecificacion', upload.array("images", 5), postImagenUbicacion)
router.delete('/deleteFoto/:idFoto', deleteFotoProducto)
router.get('/:idzona/:idespecificacion', getFotosUbicacion);

export default router;
