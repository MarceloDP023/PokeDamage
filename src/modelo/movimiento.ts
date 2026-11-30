
import { Tipo } from './tipos.ts';

export class Movimiento {
    tipoMov: Tipo;
    potencia: number;
    precision: number;

    constructor(tipoMov: Tipo, potencia: number, precision: number) {
        this.tipoMov = tipoMov;
        this.potencia = potencia;
        this.precision = precision;
    }
}

