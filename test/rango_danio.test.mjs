
import test from 'node:test';
import assert from 'node:assert/strict';
import { Pokemon } from '../src/modelo/pokemon.ts';
import { Movimiento, CategoriaMovimiento } from '../src/modelo/movimiento.ts';
import { Naturaleza } from '../src/modelo/naturaleza.ts';
import { Tipo } from '../src/modelo/tipos.ts';
import { Clima } from '../src/modelo/clima.ts';
import { SituacionCombate } from '../src/modelo/situacion_de_combate.ts';
import { ColeccionSituacionesCombate } from '../src/modelo/coleccion_situaciones_combate.ts';

const sp = {
    vida: 0, ataque: 0, defensa: 0,
    ataque_especial: 0, defensa_especial: 0, velocidad: 0
};

function calcularRango(tipoMovimiento, tipoDefensor) {
    const atacante = new Pokemon(
        100, 120, 100, 100, 100, 100,
        Tipo.fuego, Tipo.normal, false, [], Naturaleza.fuerte, sp
    );

    const defensor = new Pokemon(
        100, 100, 100, 100, 100, 100,
        tipoDefensor, Tipo.normal, false, [], Naturaleza.fuerte, sp
    );

    const movimiento = new Movimiento(tipoMovimiento, 80, 100, CategoriaMovimiento.fisico);
    const coleccion = new ColeccionSituacionesCombate();

    coleccion.agregarSituacion('combate1', new SituacionCombate(atacante, defensor, Clima.soleado));

    return coleccion.calcularRangoDanio('combate1', movimiento);
}

test('Calcula el rango de daño entre el 85 % y el 100 %', () => {
    assert.deepEqual(calcularRango(Tipo.normal, Tipo.agua), {
        minimo: 54,
        maximo: 64
    });
});

test('El rango incorpora los modificadores de combate', () => {
    assert.deepEqual(calcularRango(Tipo.fuego, Tipo.planta), {
        minimo: 162,
        maximo: 192
    });
});

test('Un movimiento inmune tiene un rango de daño nulo', () => {
    assert.deepEqual(calcularRango(Tipo.normal, Tipo.fantasma), {
        minimo: 0,
        maximo: 0
    });
});
