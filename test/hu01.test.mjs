import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { cargarPokedex } from "../src/datos/datos_pokemon.ts";
import { ColeccionSituacionesCombate } from "../src/modelo/coleccion_situaciones_combate.ts";

const pokedex = cargarPokedex("test/datos_prueba/pokeapi");

const INFERNAPE = 392;
const RHYPERIOR = 464;

describe("HU001: Infernape contra Rhyperior", () => {
  const casos = [
    {
      nombre: "Puño Trueno: inmunidad",
      movimiento: 9,
      esperado: { minimo: 0, maximo: 0 },
    },
    {
      nombre: "Puño Fuego: poco eficaz",
      movimiento: 7,
      esperado: { minimo: 18, maximo: 21 },
    },
    {
      nombre: "Garra Umbría: efectividad neutra",
      movimiento: 421,
      esperado: { minimo: 22, maximo: 27 },
    },
    {
      nombre: "A Bocajarro: supereficaz",
      movimiento: 370,
      esperado: { minimo: 114, maximo: 134 },
    },
  ];

  for (const caso of casos) {
    test(caso.nombre, () => {
      const coleccion = new ColeccionSituacionesCombate(pokedex);

      coleccion.registrarSituacion(
        "combate1",
        INFERNAPE,
        RHYPERIOR,
        caso.movimiento,
      );

      assert.deepEqual(coleccion.calcularRangoDanio("combate1"), caso.esperado);
    });
  }
});
