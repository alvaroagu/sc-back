import { Request, Response } from "express"
import Auth from "../models/auth";
import { sha256 } from "js-sha256";
import { generarJWT } from "../helpers/jwt";

export const crearUsuario = async (req: Request, res: Response) => {
    // console.log(req.body);
    let {email_user, password, usuario, id_rol, status, datecreated, distid} = req.body;
    try{ 
        // se le asigna la fecha de creación
        datecreated = new Date()
        
        // verificar el email
        const auth = await Auth.findOne({
            where: {
                email_user:email_user
            }
        });

        if(auth){
            return res.status(400).json({
                ok: false,
                msg: "El usuario ya existe con ese email"
            });
        }

        // Hashear la contraseña
        password = sha256(password);

        // crear usuario en el modelo
        const dbAuth = Auth.build({email_user, password, usuario, id_rol, status, datecreated, distid});

        // Crear el usuario en BD
        await dbAuth.save();

        // Generar repuesta exitosa
        return res.status(201).json({
            ok: true,
            msg: "usuario creado"
        });

    }catch(error){
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: "Por favor hable con el administrador",
        });
    }
}

export const loginUsuario = async (req: Request, res: Response) => {
    try {
        const {email_user, password} = req.body;
        
        // Ver si hace match el correo
        const dbUser = await Auth.findOne({
            where: {
                email_user:email_user
            }
        });

        if(!dbUser){
            return res.status(400).json({
                ok:false,
                msg: "El correo no existe"
            });
        }

        // confirmar si el password hace match
        const validPassword = (dbUser.getDataValue("password") == sha256(password))
        if(!validPassword){
            return res.status(400).json({
                ok:false,
                msg: "Usuario/Contraseña incorrecto"
            });
        }

        // Generar JWT
        const token = await generarJWT(dbUser.getDataValue("id_rol"), dbUser.getDataValue("email_user"), 
            dbUser.getDataValue("distid"), dbUser.getDataValue("usuario"))

        return res.json({
            ok:true,
            rol: dbUser.getDataValue("id_rol"),
            email_user: dbUser.getDataValue("email_user"),
            distid: dbUser.getDataValue("distid"),
            usuario: dbUser.getDataValue("usuario"),
            token,

        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador"
        });
    }
}

export const revalidarToken = async (req: Request, res: Response) => {
    const {rol, email_user, distid, usuario} = req;

    // Generar el JWT
    const token = await generarJWT(rol, email_user, distid, usuario);

    return res.json({
        ok: true,
        rol,
        email_user,
        distid,
        usuario,
        token
    });
}