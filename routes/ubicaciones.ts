import { Router } from "express";
import { deleteUbicaciones, getUbicaciones, postUbicaciones } from "../controllers/ubicaciones";

const router = Router();

//   /api/ubicaciones

router.get('/:productoid/:distid', getUbicaciones);
router.post('/postUbicacion', postUbicaciones);
router.delete('/deleteUbicacion/:id', deleteUbicaciones);


export default router;
