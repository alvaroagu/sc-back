import { Router } from "express";
import { getAlmacenista } from "../controllers/almacenista";

const router = Router();

// /api/almacenista

router.get('/', getAlmacenista)

export default router;