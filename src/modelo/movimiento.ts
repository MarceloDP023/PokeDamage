import { Tipo } from './tipos.ts';

export enum CategoriaMovimiento {
    fisico,
    especial
}

export class Movimiento {
    tipoMov: Tipo;
    potencia: number;
    precision: number;
    categoria: CategoriaMovimiento;

    constructor(tipoMov: Tipo,potencia: number,precision: number,categoria: CategoriaMovimiento) {
        this.tipoMov = tipoMov;
        this.potencia = potencia;
        this.precision = precision;
        this.categoria = categoria;
    }
}


