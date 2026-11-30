import { Tipo } from './tipos.ts';
import { Movimiento } from './movimiento.ts';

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

    constructor(
        vida: number,
        ataque: number,
        ataque_especial: number,
        defensa: number,
        defensa_especial: number,
        velocidad: number,
        tipo_1: Tipo,
        tipo_2: Tipo,
        quemado: boolean,
        movimientos: Movimiento[]
    ) {
        this.vida = vida;
        this.ataque = ataque;
        this.ataque_especial = ataque_especial;
        this.defensa = defensa;
        this.defensa_especial = defensa_especial;
        this.velocidad = velocidad;
        this.tipo_1 = tipo_1;
        this.tipo_2 = tipo_2;
        this.quemado = quemado;
        this.movimientos = movimientos;
    }
}

