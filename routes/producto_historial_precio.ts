import { Router } from "express";
import { getHistorialPrecio } from "../controllers/producto_historial_precio";

const router = Router();

// api/producto_historial_precio 
router.get('/', getHistorialPrecio)

export default router;