import { Request, Response } from "express"
import Empleado from "../models/empleado";
import Auth from "../models/auth";
import { sha256 } from "js-sha256";
import UsuariosMercadoLibre from "../models/usuarios_mercadolibre";

export const getEmpleados = async (req: Request, res: Response) => {
    try {

        const dbEmpleado = await Empleado.findAll()

        return res.status(200).json({
            Empleados: dbEmpleado
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}

export const postEmpleado = async (req: Request, res: Response) => {

    try {
        let idUsuario
        const { cedula, nombre, correo, id_rol } = req.body;

        await Empleado.max('idempleado') // Obtener el valor máximo de la columna "id"
            .then(async (maxId) => {
                idUsuario = Number(maxId) + 1; // Asignar el valor máximo a una variable
                const dbEmpleadoInsertar = Empleado.build({
                    idempleado: idUsuario,
                    distid: "RRR555",
                    cedula: 'V' + cedula,
                    nombre,
                    direccion: 'Pto Ordaz',
                    correo
                });
                await dbEmpleadoInsertar.save();


                // verificar el email
                const auth = await Auth.findOne({
                    where: {
                        email_user: correo
                    }
                });

                if (auth) {
                    return res.status(400).json({
                        ok: false,
                        msg: "El usuario ya existe con ese email. Pero se creo el empleado"
                    });
                }

                // Hashear la contraseña
                let password = sha256(cedula);

                // crear usuario en el modelo
                const dbAuth = Auth.build({
                    email_user: correo,
                    password,
                    usuario: idUsuario,
                    id_rol,
                    status: 1,
                    distid: "RRR555",
                });

                // Crear el usuario en BD
                await dbAuth.save();
            })

        // Generar repuesta exitosa
        return res.status(201).json({
            ok: true,
            idUsuario: idUsuario,
            msg: "Empleado registrada satisfactoriamente",
        });

    } catch (error) {
        console.log(error);
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}

export const postUsuarioMl = async (req: Request, res: Response) => {
    try {
        let idUsuario
        const { correo, empleado } = req.body;

        await UsuariosMercadoLibre.max('id') // Obtener el valor máximo de la columna "id"
        .then(async (maxId) => {
            idUsuario = Number(maxId) + 1; // Asignar el valor máximo a una variable
            const dbUsuarioml = UsuariosMercadoLibre.build({
                id: idUsuario,
                correo,
                estado: 1,
                id_empleado: empleado,
            });
            await dbUsuarioml.save();
        })

        // Generar repuesta exitosa
        return res.status(201).json({
            ok: true,
            msg: "Usuario registrado satisfactoriamente",
        });

    } catch (error) {
        return res.status(500).json({
            ok: false,
            msg: "Hable con el administrador",
            errorMsg: error
        });
    }
}