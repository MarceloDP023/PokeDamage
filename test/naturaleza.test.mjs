
import test from 'node:test';
import assert from 'node:assert/strict';
import { Naturaleza, Estadistica, multiplicadorNaturaleza } from '../src/modelo/naturaleza.ts';

test('La naturaleza modifica correctamente las estadísticas', () => {
    assert.equal(multiplicadorNaturaleza(Naturaleza.firme, Estadistica.ataque), 1.1);
    assert.equal(multiplicadorNaturaleza(Naturaleza.firme, Estadistica.ataque_especial), 0.9);
    assert.equal(multiplicadorNaturaleza(Naturaleza.firme, Estadistica.defensa), 1);
    assert.equal(multiplicadorNaturaleza(Naturaleza.fuerte, Estadistica.ataque), 1);
});
