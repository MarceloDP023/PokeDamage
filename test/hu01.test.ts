import { describe, test, expect } from "bun:test";

import { cargarPokedex } from "../src/datos/datos_pokemon.ts";
import { ColeccionSituacionesCombate } from "../src/modelo/coleccion_situaciones_combate.ts";
import { Naturaleza } from "../src/modelo/naturaleza.ts";
import { fileURLToPath } from "node:url";

const pokedex = cargarPokedex(
  fileURLToPath(new URL("./datos_prueba/pokeapi", import.meta.url)),
);

const INFERNAPE = 392;
const RHYPERIOR = 464;

const PUNIO_FUEGO = 7;
const PUNIO_TRUENO = 9;
const GARRA_UMBRIA = 421;
const A_BOCAJARRO = 370;

const COMBATE = "combate1";

const configuracionBasica = {
  naturaleza: Naturaleza.fuerte,
  sp: {
    vida: 0,
    ataque: 0,
    ataque_especial: 0,
    defensa: 0,
    defensa_especial: 0,
    velocidad: 0,
  },
};

const infernapeOptimo = {
  ...configuracionBasica,
  naturaleza: Naturaleza.firme,
  sp: {
    ...configuracionBasica.sp,
    ataque: 32,
    velocidad: 32,
    vida: 2,
  },
};

const rhyperiorOptimo = {
  ...configuracionBasica,
  naturaleza: Naturaleza.osada,
  sp: {
    ...configuracionBasica.sp,
    defensa: 32,
    vida: 32,
    velocidad: 2,
  },
};

describe("HU001: Infernape contra Rhyperior", () => {
  const casos = [
    {
      nombre:
        "Infernape y Rhyperior con configuraciones óptimas: Puño Trueno [0-0] PS",
      movimiento: PUNIO_TRUENO,
      atacante: infernapeOptimo,
      defensor: rhyperiorOptimo,
      esperado: { minimo: 0, maximo: 0 },
    },
    {
      nombre:
        "Infernape y Rhyperior con configuraciones óptimas: Puño Fuego [18-22] PS",
      movimiento: PUNIO_FUEGO,
      atacante: infernapeOptimo,
      defensor: rhyperiorOptimo,
      esperado: { minimo: 18, maximo: 22 },
    },
    {
      nombre:
        "Infernape y Rhyperior con configuraciones óptimas: Garra Umbría [23-28] PS",
      movimiento: GARRA_UMBRIA,
      atacante: infernapeOptimo,
      defensor: rhyperiorOptimo,
      esperado: { minimo: 23, maximo: 28 },
    },
    {
      nombre:
        "Infernape y Rhyperior con configuraciones óptimas: A Bocajarro [116-140] PS",
      movimiento: A_BOCAJARRO,
      atacante: infernapeOptimo,
      defensor: rhyperiorOptimo,
      esperado: { minimo: 116, maximo: 140 },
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

      expect(
        coleccion.calcularRangoDanio(COMBATE, caso.atacante, caso.defensor),
      ).toStrictEqual(caso.esperado);
    });
  }
});
