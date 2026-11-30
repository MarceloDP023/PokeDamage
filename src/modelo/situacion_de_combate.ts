import { Pokemon } from './pokemon.ts';
import { Clima } from './clima.ts';

export class SituacionCombate {
    pokemon_atacante: Pokemon;
    pokemon_defensor: Pokemon;
    clima: Clima;

    constructor(
        pokemon_atacante: Pokemon,
        pokemon_defensor: Pokemon,
        clima: Clima
    ) {
        this.pokemon_atacante = pokemon_atacante;
        this.pokemon_defensor = pokemon_defensor;
        this.clima = clima;
    }
}

