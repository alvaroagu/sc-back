import { Router } from "express";
import { getEmpleados, postEmpleado, postUsuarioMl } from "../controllers/empleado";


///api/empleado

const router = Router();

router.get('/', getEmpleados)
router.post('/postNewEmpleado', postEmpleado)
router.post('/postNewUsuarioml', postUsuarioMl)

export default router;