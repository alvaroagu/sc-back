import { Router } from "express";
import { getFormasDePago } from "../controllers/formas_de_pago";

const router = Router();

router.get('/', getFormasDePago)

export default router;