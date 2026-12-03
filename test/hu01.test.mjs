import test from "node:test";
import assert from "node:assert/strict";

import { cargarPokedex } from "../src/datos/datos_pokemon.ts";
import { ColeccionSituacionesCombate } from "../src/modelo/coleccion_situaciones_combate.ts";

const pokedex = cargarPokedex("test/datos_prueba/pokeapi");

test("HU001: Calcula el rango de daño de Infernape contra Rhyperior", () => {
  const coleccion = new ColeccionSituacionesCombate(pokedex);

  // Puño Trueno: inmunidad
  coleccion.registrarSituacion("combate1", 392, 464, 9);

  assert.deepEqual(coleccion.calcularRangoDanio("combate1"), {
    minimo: 0,
    maximo: 0,
  });

  // Puño Fuego: poco eficaz
  coleccion.registrarSituacion("combate2", 392, 464, 7);

  assert.deepEqual(coleccion.calcularRangoDanio("combate2"), {
    minimo: 18,
    maximo: 21,
  });

  // Garra Umbría: efectividad neutra
  coleccion.registrarSituacion("combate3", 392, 464, 421);

  assert.deepEqual(coleccion.calcularRangoDanio("combate3"), {
    minimo: 22,
    maximo: 27,
  });

  // A Bocajarro: supereficaz
  coleccion.registrarSituacion("combate4", 392, 464, 370);

  assert.deepEqual(coleccion.calcularRangoDanio("combate4"), {
    minimo: 114,
    maximo: 134,
  });
});
