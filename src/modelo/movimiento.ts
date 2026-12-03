
import { Tipo } from './tipos.ts';

export enum CategoriaMovimiento {
    fisico,
    especial
}

export class Movimiento {
    readonly id: number;
    readonly nombre: string;
    readonly tipoMov: Tipo;
    readonly potencia: number;
    readonly precision: number;
    readonly categoria: CategoriaMovimiento;

    constructor(
        id: number,
        nombre: string,
        tipoMov: Tipo,
        potencia: number,
        precision: number,
        categoria: CategoriaMovimiento
    ) {
        this.id = id;
        this.nombre = nombre;
        this.tipoMov = tipoMov;
        this.potencia = potencia;
        this.precision = precision;
        this.categoria = categoria;
    }
}



