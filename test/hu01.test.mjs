
import test from 'node:test';
import assert from 'node:assert/strict';
import { obtenerEstadisticasBase, obtenerMovimiento } from '../src/datos/datos_pokemon.ts';
import { Pokemon } from '../src/modelo/pokemon.ts';
import { Naturaleza } from '../src/modelo/naturaleza.ts';
import { Tipo } from '../src/modelo/tipos.ts';
import { Clima } from '../src/modelo/clima.ts';
import { SituacionCombate } from '../src/modelo/situacion_de_combate.ts';
import { ColeccionSituacionesCombate } from '../src/modelo/coleccion_situaciones_combate.ts';

const sp = {
    vida: 0, ataque: 0, defensa: 0,
    ataque_especial: 0, defensa_especial: 0, velocidad: 0
};

function crearPokemon(nombre, tipo1, tipo2) {
    const e = obtenerEstadisticasBase(nombre);

    return new Pokemon(
        e.vida, e.ataque, e.ataque_especial,
        e.defensa, e.defensa_especial, e.velocidad,
        tipo1, tipo2, false, [], Naturaleza.fuerte, sp
    );
}

test('HU001: Infernape contra Rhyperior con cuatro efectividades', () => {
    const infernape = crearPokemon('infernape', Tipo.fuego, Tipo.lucha);
    const rhyperior = crearPokemon('rhyperior', Tipo.tierra, Tipo.roca);

    const coleccion = new ColeccionSituacionesCombate();
    coleccion.agregarSituacion(
        'combate1',
        new SituacionCombate(infernape, rhyperior, Clima.neutral)
    );

    const casos = [
        ['thunder-punch', Tipo.electrico, { minimo: 0, maximo: 0 }],
        ['fire-punch', Tipo.fuego, { minimo: 18, maximo: 21 }],
        ['shadow-claw', Tipo.fantasma, { minimo: 22, maximo: 27 }],
        ['close-combat', Tipo.lucha, { minimo: 114, maximo: 134 }]
    ];

    for (const [nombre, tipo, esperado] of casos) {
        const movimiento = obtenerMovimiento(nombre, tipo);
        const resultado = coleccion.calcularRangoDanio('combate1', movimiento);

        assert.deepEqual(resultado, esperado, `Movimiento: ${nombre}`);
    }
});
