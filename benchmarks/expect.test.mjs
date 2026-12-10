import { test, expect } from "bun:test";

import { cargarPokedex } from "../src/datos/datos_pokemon.ts";
import { ColeccionSituacionesCombate } from "../src/modelo/coleccion_situaciones_combate.ts";

test("Rango de daño de A Bocajarro", () => {
  const pokedex = cargarPokedex("test/datos_prueba/pokeapi");
  const coleccion = new ColeccionSituacionesCombate(pokedex);

  coleccion.registrarSituacion("combate1", 392, 464, 370);

  expect(coleccion.calcularRangoDanio("combate1")).toStrictEqual({
    minimo: 114,
    maximo: 134,
  });
});
