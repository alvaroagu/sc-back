import { Router } from "express";
import multer from "multer";
import { deleteFotoProducto, getFotoById, getFotoProducto, postImagenFoto } from "../controllers/foto_producto";

const router = Router();

// Configurar multer para manejar la subida de archivos con filtro para .jpeg y .jpg
const storage = multer.diskStorage({
    destination: 'uploads/productos'
});

const upload = multer({
    storage,
    fileFilter(req, file, cb: any) {
        if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/jpg') {
            cb(null, true);
        } else {
            cb(new Error(`Solo se permiten archivos .jpeg y .jpg y el archivo es de: ${file.mimetype}`), false);
        }
    },
});

//   /api/foto_producto
router.get('/getFotoById', getFotoById);
router.get('/uploads/:nombreFoto', getFotoProducto);
router.post('/postFotoProducto/:idProducto', upload.array("images", 30), postImagenFoto)
router.delete('/deleteFoto/:idFoto', deleteFotoProducto)


export default router;
