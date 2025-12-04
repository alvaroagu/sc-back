import jwt from 'jsonwebtoken'

export const generarJWT = (rol: number, email_user: string, distid: string, usuario:number) => {
    const payload = {rol, email_user, distid, usuario};
    return new Promise((resolve, reject) => {
        jwt.sign(payload, process.env.SECRET_JWT_SEED || '1234', {
            expiresIn: '24h'
        }, (err, token) => {
            if(err){
                // TODO MAL
                console.log(err);
                reject(err)
            }
            else{
                // TODO BIEN
                resolve(token)
            }
        });
    });
}