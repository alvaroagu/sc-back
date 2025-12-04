import { Router } from "express";
import { crearUsuario, loginUsuario, revalidarToken } from "../controllers/auth";
import { check } from "express-validator";
import { validarCampos } from "../middlewares/validar-campos";
import { validarJWT } from "../middlewares/validad-jwt";

const router = Router();

// Crear un nuevo usuario
router.post('/new',[
    check('usuario', "El Usuario es obligatorio").not().isEmpty(),
    check('id_rol', "El rol es obligatorio").not().isEmpty(),
    check('email_user', "El correo es obligatorio").isEmail(),
    check('password', 'La contraseña tiene que ser mas de 6 caracteres').isLength({min:6}),
    validarCampos
], 
crearUsuario);

// login de usuario
router.post('/', [
    check('password', 'La contraseña es muy corta').isLength({min: 6}),
    validarCampos
],
 loginUsuario);

// validar y revalidar token
router.get('/renew', validarJWT, revalidarToken);



export default router;