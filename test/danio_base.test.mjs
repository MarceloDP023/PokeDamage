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

const atacante = new Pokemon(
    100, 120, 80, 100, 100, 100,
    Tipo.fuego, Tipo.lucha, false, [], Naturaleza.fuerte, sp
);

const defensor = new Pokemon(
    100, 100, 100, 100, 130, 100,
    Tipo.agua, Tipo.normal, false, [], Naturaleza.fuerte, sp
);

const coleccion = new ColeccionSituacionesCombate();
coleccion.agregarSituacion('combate1', new SituacionCombate(atacante, defensor, Clima.soleado));

test('Calcula el daño base según la categoría del movimiento', () => {
    const fisico = new Movimiento(Tipo.normal, 80, 100, CategoriaMovimiento.fisico);
    const especial = new Movimiento(Tipo.normal, 80, 100, CategoriaMovimiento.especial);

    assert.equal(coleccion.calcularDanioBase('combate1', fisico), 43);
    assert.equal(coleccion.calcularDanioBase('combate1', especial), 25);
});

test('Rechaza una situación de combate inexistente', () => {
    const movimiento = new Movimiento(Tipo.normal, 80, 100, CategoriaMovimiento.fisico);

    assert.throws(() => coleccion.calcularDanioBase('inexistente', movimiento));
});
