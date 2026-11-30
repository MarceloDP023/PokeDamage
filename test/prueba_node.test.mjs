
import test from 'node:test';
import assert from 'node:assert/strict';
import { Tipo } from '../src/modelo/tipos.ts';

test('Se puede utilizar un tipo de Pokémon', () => {
    assert.equal(Tipo.fuego, 6);
});
