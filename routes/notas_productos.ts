import { Router } from "express";
import { getNotasById, postNotas } from "../controllers/notas_productos";

const router = Router()

router.get('/', getNotasById)
router.post('/postNota', postNotas)

export default router;