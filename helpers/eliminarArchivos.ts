import fs from 'fs';

/**
 * Elimina los archivos creados por el backend; ya sea word, txt, excel, etc.
 * Esto con el proposito de no dejar archivos residuos en el programa,
 * se crea el archivo, lo envia al usuario y se borra de inmediato
 * @param a Es la ruta donde se encuentra el archivo.
 * @returns Retorna un boolean, si es true, lo borro, si es false hay un error.
 */
export const borrarArchivo = (path:string): boolean => {
    // Para eliminar el archivo
fs.unlink(path, (err: NodeJS.ErrnoException | null) => {
    if (err) {
        console.error(err);
        return false;
    }
});
    return true
}