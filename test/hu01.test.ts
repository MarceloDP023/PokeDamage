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

const infernapeSP = {
  ...configuracionBasica,
  sp: {
    ...configuracionBasica.sp,
    ataque: 32,
  },
};

const rhyperiorSP = {
  ...configuracionBasica,
  sp: {
    ...configuracionBasica.sp,
    defensa: 32,
  },
};

const infernapeFirme = {
  ...configuracionBasica,
  naturaleza: Naturaleza.firme,
};

const rhyperiorOsado = {
  ...configuracionBasica,
  naturaleza: Naturaleza.osada,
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
      nombre: "Puño Trueno: sin efecto [0-0] PS",
      movimiento: PUNIO_TRUENO,
      atacante: configuracionBasica,
      defensor: configuracionBasica,
      esperado: { minimo: 0, maximo: 0 },
    },
    {
      nombre: "Puño Fuego: poco eficaz [18-21] PS",
      movimiento: PUNIO_FUEGO,
      atacante: configuracionBasica,
      defensor: configuracionBasica,
      esperado: { minimo: 18, maximo: 21 },
    },
    {
      nombre: "Garra Umbría: eficaz [22-27] PS",
      movimiento: GARRA_UMBRIA,
      atacante: configuracionBasica,
      defensor: configuracionBasica,
      esperado: { minimo: 22, maximo: 27 },
    },
    {
      nombre: "A Bocajarro: muy eficaz [114-134] PS",
      movimiento: A_BOCAJARRO,
      atacante: configuracionBasica,
      defensor: configuracionBasica,
      esperado: { minimo: 114, maximo: 134 },
    },
    {
      nombre: "A Bocajarro: Infernape con 32 SP en ataque [140-168] PS",
      movimiento: A_BOCAJARRO,
      atacante: infernapeSP,
      defensor: configuracionBasica,
      esperado: { minimo: 140, maximo: 168 },
    },
    {
      nombre: "A Bocajarro: Rhyperior con 32 SP en defensa [92-110] PS",
      movimiento: A_BOCAJARRO,
      atacante: configuracionBasica,
      defensor: rhyperiorSP,
      esperado: { minimo: 92, maximo: 110 },
    },
    {
      nombre: "A Bocajarro: Infernape de naturaleza firme [122-146] PS",
      movimiento: A_BOCAJARRO,
      atacante: infernapeFirme,
      defensor: configuracionBasica,
      esperado: { minimo: 122, maximo: 146 },
    },
    {
      nombre: "A Bocajarro: Rhyperior de naturaleza osada [102-122] PS",
      movimiento: A_BOCAJARRO,
      atacante: configuracionBasica,
      defensor: rhyperiorOsado,
      esperado: { minimo: 102, maximo: 122 },
    },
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
