
import test from 'node:test';
import assert from 'node:assert/strict';
import { Pokemon } from '../src/modelo/pokemon.ts';
import { Naturaleza } from '../src/modelo/naturaleza.ts';
import { Tipo } from '../src/modelo/tipos.ts';

function crearPokemon(sp) {
    return new Pokemon(
        100, 100, 100, 100, 100, 100,
        Tipo.fuego, Tipo.lucha, false, [],
        Naturaleza.firme, sp
    );
}

test('Calcula las estadísticas finales de un Pokémon', () => {
    const pokemon = crearPokemon({
        vida: 20, ataque: 32, defensa: 14,
        ataque_especial: 0, defensa_especial: 0, velocidad: 0
    });

    assert.equal(pokemon.vida, 195);
    assert.equal(pokemon.ataque, 167);
    assert.equal(pokemon.defensa, 134);
    assert.equal(pokemon.ataque_especial, 108);
    assert.equal(pokemon.defensa_especial, 120);
    assert.equal(pokemon.velocidad, 120);
});

test('Rechaza más de 32 puntos en una estadística', () => {
    assert.throws(() => crearPokemon({
        vida: 0, ataque: 33, defensa: 0,
        ataque_especial: 0, defensa_especial: 0, velocidad: 0
    }), RangeError);
});

test('Rechaza más de 66 puntos en total', () => {
    assert.throws(() => crearPokemon({
        vida: 12, ataque: 12, defensa: 12,
        ataque_especial: 12, defensa_especial: 12, velocidad: 12
    }), RangeError);
});
