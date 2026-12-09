import { test } from "node:test";
import assert from "node:assert/strict";

import { cargarPokedex } from "../src/datos/datos_pokemon.ts";
import { ColeccionSituacionesCombate } from "../src/modelo/coleccion_situaciones_combate.ts";

test("Rango de daño de A Bocajarro", () => {
  const pokedex = cargarPokedex("test/datos_prueba/pokeapi");
  const coleccion = new ColeccionSituacionesCombate(pokedex);

  coleccion.registrarSituacion("combate1", 392, 464, 370);

  assert.deepEqual(coleccion.calcularRangoDanio("combate1"), {
    minimo: 114,
    maximo: 134,
  });
});
