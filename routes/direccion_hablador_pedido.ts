import { Router } from "express";
import { getDireccionHablador, postDireccionHabladorPedido } from "../controllers/direccion_hablador_pedido";

const router = Router();

router.get('/', getDireccionHablador)
router.post('/postDireccionHablador', postDireccionHabladorPedido)

export default router;