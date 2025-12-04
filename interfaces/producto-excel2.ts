// Interfaces
interface ProductoExcelWeb {
    id: number;
    codigo: string;
    nombre: string;
    categoria: string;
    marca: string;
    stock: number;
    precioSD: number | undefined;
    precioCD: number | undefined;
    nuevo?: boolean; // Si es opcional
}