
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

function calcularDanio(
    tipoAtacante, tipoDefensor, tipoMovimiento,
    clima = Clima.soleado,
    quemado = false,
    categoria = CategoriaMovimiento.fisico
) {
    const atacante = new Pokemon(
        100, 120, 100, 100, 100, 100,
        tipoAtacante, Tipo.normal, quemado, [], Naturaleza.fuerte, sp
    );

    const defensor = new Pokemon(
        100, 100, 100, 100, 100, 100,
        tipoDefensor, Tipo.normal, false, [], Naturaleza.fuerte, sp
    );

    const movimiento = new Movimiento(tipoMovimiento, 80, 100, categoria);
    const coleccion = new ColeccionSituacionesCombate();

    coleccion.agregarSituacion('combate1', new SituacionCombate(atacante, defensor, clima));

    return coleccion.calcularDanioFinal('combate1', movimiento);
}


test('Aumenta el daño cuando se aplica STAB', () => {
    const conSTAB = calcularDanio(
        Tipo.fuego, Tipo.agua, Tipo.fuego, Clima.neutral
    );

    const sinSTAB = calcularDanio(
        Tipo.lucha, Tipo.agua, Tipo.fuego, Clima.neutral
    );

    assert.equal(conSTAB, 32);
    assert.equal(sinSTAB, 21);
    assert.ok(conSTAB > sinSTAB);
});


test('El daño aumenta con STAB, efectividad y clima soleado', () => {
    assert.equal(calcularDanio(Tipo.fuego, Tipo.planta, Tipo.fuego), 192);
});

test('Un movimiento no produce daño contra un tipo inmune', () => {
    assert.equal(calcularDanio(Tipo.fuego, Tipo.fantasma, Tipo.normal), 0);
});

test('El clima lluvioso reduce el daño de los movimientos de fuego', () => {
    const danioSoleado = calcularDanio(Tipo.fuego, Tipo.planta, Tipo.fuego, Clima.soleado);
    const danioLluvioso = calcularDanio(Tipo.fuego, Tipo.planta, Tipo.fuego, Clima.lluvioso);

    assert.equal(danioSoleado, 192);
    assert.equal(danioLluvioso, 62);
});

test('La quemadura reduce el daño de los movimientos físicos', () => {
    const danioNormal = calcularDanio(Tipo.fuego, Tipo.agua, Tipo.normal);
    const danioQuemado = calcularDanio(Tipo.fuego, Tipo.agua, Tipo.normal, Clima.soleado, true);

    assert.equal(danioNormal, 64);
    assert.equal(danioQuemado, 32);
});

test('La quemadura no reduce el daño de los movimientos especiales', () => {
    const danioNormal = calcularDanio(
        Tipo.fuego, Tipo.agua, Tipo.psiquico,
        Clima.soleado, false, CategoriaMovimiento.especial
    );

    const danioQuemado = calcularDanio(
        Tipo.fuego, Tipo.agua, Tipo.psiquico,
        Clima.soleado, true, CategoriaMovimiento.especial
    );

    assert.equal(danioNormal, 37);
    assert.equal(danioQuemado, 37);
});


