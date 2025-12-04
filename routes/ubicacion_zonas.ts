import { Router } from "express";
import { deleteZona, getZonas, postZona } from "../controllers/ubicacion_zonas";

const router = Router();

// /api/ubicacion_zonas

router.get('/', getZonas)
router.post('/agregarZona', postZona)
router.delete('/deleteZona', deleteZona);

export default router;