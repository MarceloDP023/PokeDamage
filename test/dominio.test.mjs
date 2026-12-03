import test from "node:test";
import assert from "node:assert/strict";

import { cargarPokedex } from "../src/datos/datos_pokemon.ts";
import { ColeccionSituacionesCombate } from "../src/modelo/coleccion_situaciones_combate.ts";
import { Naturaleza } from "../src/modelo/naturaleza.ts";
import { Tipo } from "../src/modelo/tipos.ts";
import { Clima } from "../src/modelo/clima.ts";

const pokedex = cargarPokedex("test/datos_prueba/pokeapi");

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
  quemado: false,
};

test("Pokedex contiene los datos de referencia de Infernape", () => {
  const pokemon = pokedex.obtenerPokemon(392);

  assert.equal(pokemon.ataque, 104);
  assert.equal(pokemon.tipo_1, Tipo.fuego);
  assert.equal(pokemon.tipo_2, Tipo.lucha);
});

test("Infernape puede aprender A Bocajarro", () => {
  assert.equal(pokedex.puedeAprenderMovimiento(392, 370), true);
});

test("Rechaza un Pokémon inexistente", () => {
  assert.throws(() => pokedex.obtenerPokemon(-1));
});

test("Rechaza un movimiento inexistente", () => {
  assert.throws(() => pokedex.obtenerMovimiento(-1));
});

test("Rechaza una situación duplicada", () => {
  const coleccion = new ColeccionSituacionesCombate(pokedex);

  coleccion.registrarSituacion("combate1", 392, 464, 370);

  assert.throws(() => coleccion.registrarSituacion("combate1", 392, 464, 370));
});

test("Rechaza el cálculo de una situación inexistente", () => {
  const coleccion = new ColeccionSituacionesCombate(pokedex);

  assert.throws(() => coleccion.calcularRangoDanio("inexistente"));
});

test("Rechaza más de 32 SP en una estadística", () => {
  const coleccion = new ColeccionSituacionesCombate(pokedex);

  coleccion.registrarSituacion("combate1", 392, 464, 370);

  const configuracion = {
    ...configuracionBasica,
    sp: {
      ...configuracionBasica.sp,
      ataque: 33,
    },
  };

  assert.throws(
    () => coleccion.calcularRangoDanio("combate1", configuracion),
    RangeError,
  );
});

test("Rechaza más de 66 SP en total", () => {
  const coleccion = new ColeccionSituacionesCombate(pokedex);

  coleccion.registrarSituacion("combate1", 392, 464, 370);

  const configuracion = {
    ...configuracionBasica,
    sp: {
      ...configuracionBasica.sp,
      ataque: 32,
      defensa: 32,
      velocidad: 3,
    },
  };

  assert.throws(
    () => coleccion.calcularRangoDanio("combate1", configuracion),
    RangeError,
  );
});

test("Los puntos de entrenamiento modifican el daño", () => {
  const coleccion = new ColeccionSituacionesCombate(pokedex);

  coleccion.registrarSituacion("combate1", 392, 464, 370);

  const configuracion = {
    ...configuracionBasica,
    sp: {
      ...configuracionBasica.sp,
      ataque: 32,
    },
  };

  assert.deepEqual(coleccion.calcularRangoDanio("combate1", configuracion), {
    minimo: 140,
    maximo: 168,
  });
});

test("La naturaleza modifica el daño", () => {
  const coleccion = new ColeccionSituacionesCombate(pokedex);

  coleccion.registrarSituacion("combate1", 392, 464, 370);

  const configuracion = {
    ...configuracionBasica,
    naturaleza: Naturaleza.firme,
  };

  assert.deepEqual(coleccion.calcularRangoDanio("combate1", configuracion), {
    minimo: 122,
    maximo: 146,
  });
});

test("El clima soleado aumenta el daño de fuego", () => {
  const coleccion = new ColeccionSituacionesCombate(pokedex);

  coleccion.registrarSituacion("combate1", 392, 464, 7, Clima.soleado);

  assert.deepEqual(coleccion.calcularRangoDanio("combate1"), {
    minimo: 27,
    maximo: 32,
  });
});

test("El clima lluvioso reduce el daño de fuego", () => {
  const coleccion = new ColeccionSituacionesCombate(pokedex);

  coleccion.registrarSituacion("combate1", 392, 464, 7, Clima.lluvioso);

  assert.deepEqual(coleccion.calcularRangoDanio("combate1"), {
    minimo: 8,
    maximo: 10,
  });
});

test("La quemadura reduce el daño físico", () => {
  const coleccion = new ColeccionSituacionesCombate(pokedex);

  coleccion.registrarSituacion("combate1", 464, 392, 9);

  const configuracion = {
    ...configuracionBasica,
    quemado: true,
  };

  const normal = coleccion.calcularRangoDanio("combate1");

  const quemado = coleccion.calcularRangoDanio("combate1", configuracion);

  assert.equal(quemado.minimo, Math.floor(normal.minimo / 2));
  assert.equal(quemado.maximo, Math.floor(normal.maximo / 2));
});
