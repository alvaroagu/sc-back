import { request, response } from "express";
import jwt from "jsonwebtoken";

interface JwtPayload {
    rol: number
    email_user: string
    distid: string
    usuario: number,
  }

export const validarJWT = (req=request, res = response, next:any) => {
    
    const token = req.header("x-token");
    if(!token){
        return res.status(401).json({
            ok: false,
            msg: 'error en el token',
        });
    }
    
    try {
       const { rol, email_user, distid, usuario} = jwt.verify(token, process.env.SECRET_JWT_SEED!) as JwtPayload;
       req.rol = rol;
       req.email_user = email_user;
       req.distid = distid;
       req.usuario = usuario;
    } catch (error) {
        return res.status(401).json({
            ok: false,
            msg: 'token no válido',
        });
    }

    //Todo OK
    next();
}