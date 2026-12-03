
import { Pokemon } from './pokemon.ts';
import { Movimiento } from './movimiento.ts';
import { Clima } from './clima.ts';

export class SituacionCombate {
    readonly pokemon_atacante: Pokemon;
    readonly pokemon_defensor: Pokemon;
    readonly movimiento: Movimiento;
    readonly clima: Clima;

    constructor(
        pokemon_atacante: Pokemon,
        pokemon_defensor: Pokemon,
        movimiento: Movimiento,
        clima: Clima
    ) {
        this.pokemon_atacante = pokemon_atacante;
        this.pokemon_defensor = pokemon_defensor;
        this.movimiento = movimiento;
        this.clima = clima;
    }
}


