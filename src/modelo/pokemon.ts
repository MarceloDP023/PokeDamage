
import { Tipo } from './tipos.ts';

export class Pokemon {
    readonly id: number;
    readonly nombre: string;
    readonly vida: number;
    readonly ataque: number;
    readonly ataque_especial: number;
    readonly defensa: number;
    readonly defensa_especial: number;
    readonly velocidad: number;
    readonly tipo_1: Tipo;
    readonly tipo_2: Tipo | undefined;
    readonly movimientos: readonly number[];

    constructor(
        id: number, nombre: string,
        vida: number, ataque: number, ataque_especial: number,
        defensa: number, defensa_especial: number, velocidad: number,
        tipo_1: Tipo, tipo_2: Tipo | undefined,
        movimientos: number[]
    ) {
        this.id = id;
        this.nombre = nombre;
        this.vida = vida;
        this.ataque = ataque;
        this.ataque_especial = ataque_especial;
        this.defensa = defensa;
        this.defensa_especial = defensa_especial;
        this.velocidad = velocidad;
        this.tipo_1 = tipo_1;
        this.tipo_2 = tipo_2;
        this.movimientos = [...movimientos];
    }
}


