import { Router } from "express";
import { deleteUbicaciones, getUbicaciones, postUbicaciones } from "../controllers/ubicaciones";
import { deleteProductoEnlace, getProductoEnlace, postProductoEnlace } from "../controllers/producto_enlace";

const router = Router();

//   /api/producto_enlace

router.get('/:productoid', getProductoEnlace);
router.post('/postProductoEnlace', postProductoEnlace);
router.delete('/deleteProductoEnlace/:id', deleteProductoEnlace);


export default router;
