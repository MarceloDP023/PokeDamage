import test from 'node:test';
import assert from 'node:assert/strict';

import { Tipo, calcularEfectividad } from '../src/modelo/tipos.ts';

test('Calcula la efectividad entre tipos', () => {
    assert.equal(calcularEfectividad(Tipo.electrico, Tipo.tierra), 0);
    assert.equal(calcularEfectividad(Tipo.fuego, Tipo.planta), 2);
    assert.equal(calcularEfectividad(Tipo.fuego, Tipo.agua), 0.5);
    assert.equal(calcularEfectividad(Tipo.normal, Tipo.agua), 1);
    assert.equal(calcularEfectividad(Tipo.planta, Tipo.tierra, Tipo.roca), 4);
    assert.equal(calcularEfectividad(Tipo.veneno, Tipo.tierra, Tipo.roca), 0.25);
});