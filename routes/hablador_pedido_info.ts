import { Router } from "express";
import { getInfoHablador, postInfoHablador } from "../controllers/hablador_pedido_info";

const router = Router();

router.get('/', getInfoHablador)
router.post('/postHabladorInfo', postInfoHablador)

export default router;