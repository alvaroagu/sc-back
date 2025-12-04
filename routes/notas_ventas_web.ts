import { Router } from "express";
import { getNotasById, postNotas } from "../controllers/notas_ventas_web";


const router = Router()

router.get('/', getNotasById)
router.post('/postNota', postNotas)

export default router;