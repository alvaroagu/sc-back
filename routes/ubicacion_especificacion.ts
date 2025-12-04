import { Router } from "express";
import { deleteEspecificaciones, getEspecificaciones, postEspecificaciones } from "../controllers/ubicacion_especificacion";

const router = Router();

// /api/ubicacion_especificacion

router.get('/', getEspecificaciones)
router.post('/agregarEspecificacion', postEspecificaciones)
router.delete('/deleteEspecificacion', deleteEspecificaciones);

export default router;