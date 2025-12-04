import { Router } from "express";
import { getZonas } from "../controllers/ubicacion_zonas";
import { deleteProductoZonaEspecifica, getUbicacionZonaEspecificacion, postUbicacionZonaEspecificacion } from "../controllers/ubicacion_zona_especificacion";

const router = Router();

// /api/ubicacion_zonas_especificacion

router.post('/postUbicacionZonEspe', postUbicacionZonaEspecificacion);
router.post('/borrarProducto/:idZona/:idEspeficicacion', deleteProductoZonaEspecifica);
router.get('/:idZona/:idEspeficicacion', getUbicacionZonaEspecificacion);

export default router;