
import { Tipo } from './tipos.ts';
import { Movimiento } from './movimiento.ts';
import { Naturaleza, Estadistica, multiplicadorNaturaleza } from './naturaleza.ts';

type PuntosEntrenamiento = {
    vida: number;
    ataque: number;
    defensa: number;
    ataque_especial: number;
    defensa_especial: number;
    velocidad: number;
};

function calcularEstadistica(
    base: number,
    sp: number,
    naturaleza: Naturaleza,
    estadistica: Estadistica
): number {
    return Math.floor((base + sp + 20) * multiplicadorNaturaleza(naturaleza, estadistica));
}

export class Pokemon {
    vida: number;
    ataque: number;
    ataque_especial: number;
    defensa: number;
    defensa_especial: number;
    velocidad: number;
    tipo_1: Tipo;
    tipo_2: Tipo;
    quemado: boolean;
    movimientos: Movimiento[];
    naturaleza: Naturaleza;

    constructor(
        vida: number, ataque: number, ataque_especial: number,
        defensa: number, defensa_especial: number, velocidad: number,
        tipo_1: Tipo, tipo_2: Tipo, quemado: boolean,
        movimientos: Movimiento[], naturaleza: Naturaleza, sp: PuntosEntrenamiento
    ) {
        const puntos = Object.values(sp);

        if (puntos.some(p => !Number.isInteger(p) || p < 0 || p > 32) ||
            puntos.reduce((total, p) => total + p, 0) > 66) {
            throw new RangeError('Distribucion de puntos de entrenamiento no valida');
        }

        this.vida = vida + sp.vida + 75;
        this.ataque = calcularEstadistica(ataque, sp.ataque, naturaleza, Estadistica.ataque);
        this.defensa = calcularEstadistica(defensa, sp.defensa, naturaleza, Estadistica.defensa);
        this.ataque_especial = calcularEstadistica(ataque_especial, sp.ataque_especial, naturaleza, Estadistica.ataque_especial);
        this.defensa_especial = calcularEstadistica(defensa_especial, sp.defensa_especial, naturaleza, Estadistica.defensa_especial);
        this.velocidad = calcularEstadistica(velocidad, sp.velocidad, naturaleza, Estadistica.velocidad);

        this.tipo_1 = tipo_1;
        this.tipo_2 = tipo_2;
        this.quemado = quemado;
        this.movimientos = movimientos;
        this.naturaleza = naturaleza;
    }
}

