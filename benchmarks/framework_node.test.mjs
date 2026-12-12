import { describe, test, beforeEach } from "node:test";
import assert from "node:assert/strict";
import { cargarPokedex } from "../src/datos/datos_pokemon.ts";
import { ColeccionSituacionesCombate } from "../src/modelo/coleccion_situaciones_combate.ts";

const pokedex = cargarPokedex("test/datos_prueba/pokeapi");

const casos = [
  ["Puño Trueno", 9, 0, 0],
  ["Puño Fuego", 7, 18, 21],
  ["Garra Umbría", 421, 22, 27],
  ["A Bocajarro", 370, 114, 134],
];

describe("HU001", () => {
  let coleccion;

  beforeEach(() => {
    coleccion = new ColeccionSituacionesCombate(pokedex);
  });

  for (const [nombre, movimiento, minimo, maximo] of casos) {
    test(nombre, () => {
      coleccion.registrarSituacion("combate1", 392, 464, movimiento);

      assert.deepEqual(coleccion.calcularRangoDanio("combate1"), {
        minimo,
        maximo,
      });
    });
  }
});
