import { Router } from "express";
import { getTiendasWeb } from "../controllers/tiendas_web";

const router = Router();

router.get('/', getTiendasWeb)

export default router;