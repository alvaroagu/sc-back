import { Router } from "express";
import { getItemsVentas, getItemsVentasById, updateItem } from "../controllers/items_ventas_web";

const router = Router();

router.get('/', getItemsVentas)
router.get('/byId', getItemsVentasById)
router.put('/upd', updateItem)

export default router;