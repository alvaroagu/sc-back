import { Router } from "express";
import { deleteVentas, getVentas, getVentasPorFecha, postVentas } from "../controllers/ventas_web";

const router = Router();

//   /api/ventas_web

router.get('/', getVentas);
router.get('/getventasPorFecha', getVentasPorFecha);
router.post('/postVentas', postVentas);
router.delete('/deleteVenta', deleteVentas);


export default router;
