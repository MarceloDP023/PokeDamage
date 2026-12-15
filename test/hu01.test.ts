import { describe, test, expect } from "bun:test";

import { cargarPokedex } from "../src/datos/datos_pokemon.ts";
import { ColeccionSituacionesCombate } from "../src/modelo/coleccion_situaciones_combate.ts";
import { fileURLToPath } from "node:url";

const pokedex = cargarPokedex(
  fileURLToPath(new URL("./datos_prueba/pokeapi", import.meta.url)),
);

// Pokémon
const INFERNAPE = 392;
const RHYPERIOR = 464;

// Movimientos
const PUNIO_FUEGO = 7;
const PUNIO_TRUENO = 9;
const GARRA_UMBRIA = 421;
const A_BOCAJARRO = 370;

const COMBATE = "combate1";

describe("HU001: Infernape contra Rhyperior", () => {
  const casos = [
    {
      nombre: "Puño Trueno: sin efecto [0-0] PS",
      movimiento: PUNIO_TRUENO,
      esperado: { minimo: 0, maximo: 0 },
    },
    {
      nombre: "Puño Fuego: poco eficaz [18-21] PS",
      movimiento: PUNIO_FUEGO,
      esperado: { minimo: 18, maximo: 21 },
    },
    {
      nombre: "Garra Umbría: eficaz [22-27] PS",
      movimiento: GARRA_UMBRIA,
      esperado: { minimo: 22, maximo: 27 },
    },
    {
      nombre: "A Bocajarro: muy eficaz [114-134] PS",
      movimiento: A_BOCAJARRO,
      esperado: { minimo: 114, maximo: 134 },
    },
  ];

  for (const caso of casos) {
    test(caso.nombre, () => {
      const coleccion = new ColeccionSituacionesCombate(pokedex);

      coleccion.registrarSituacion(
        COMBATE,
        INFERNAPE,
        RHYPERIOR,
        caso.movimiento,
      );

      expect(coleccion.calcularRangoDanio(COMBATE)).toStrictEqual(
        caso.esperado,
      );
    });
  }
});
