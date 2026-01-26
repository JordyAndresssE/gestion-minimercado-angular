import { Categoria } from './categoria.model';

export interface Producto {
    id: string;
    nombre: string;
    precio: number;
    categoria: Categoria;
}
