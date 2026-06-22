// Interface que define los atributos de un producto en la aplicación.
export interface Producto {
    id: number;
    nombre: string;
    descripcion: string;
    precio: number;
    imagen: string;
    categoria: string;
    stock: number;
    cant: number;
    disponibilidad: boolean;
}