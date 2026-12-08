import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { cargarPokedex } from "../src/datos/datos_pokemon.ts";
import { ColeccionSituacionesCombate } from "../src/modelo/coleccion_situaciones_combate.ts";
import { SituacionCombate } from "../src/modelo/situacion_de_combate.ts";
import { Naturaleza, Estadistica } from "../src/modelo/naturaleza.ts";
import { Tipo } from "../src/modelo/tipos.ts";
import { Clima } from "../src/modelo/clima.ts";

const pokedex = cargarPokedex("test/datos_prueba/pokeapi");

// Pokémon
const INFERNAPE = 392;
const RHYPERIOR = 464;

// Movimientos
const PUNIO_FUEGO = 7;
const PUNIO_TRUENO = 9;
const SURF = 57;
const RAYO_SOLAR = 76;
const A_BOCAJARRO = 370;
const PUYA_NOCIVA = 398;
const GARRA_UMBRIA = 421;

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

function crearSituacion(atacante, defensor, movimiento) {
  return new SituacionCombate(
    pokedex.obtenerPokemon(atacante),
    pokedex.obtenerPokemon(defensor),
    pokedex.obtenerMovimiento(movimiento),
    Clima.neutral,
  );
}

// ============================================================
// POKEDEX
// ============================================================

describe("Pokedex", () => {
  test("Contiene los datos de referencia de Infernape", () => {
    const pokemon = pokedex.obtenerPokemon(INFERNAPE);

    assert.equal(pokemon.ataque, 104);
    assert.equal(pokemon.tipo_1, Tipo.fuego);
    assert.equal(pokemon.tipo_2, Tipo.lucha);
  });

  test("Infernape puede aprender A Bocajarro", () => {
    assert.equal(pokedex.puedeAprenderMovimiento(INFERNAPE, A_BOCAJARRO), true);
  });

  test("Rechaza un Pokémon inexistente", () => {
    assert.throws(
      () => pokedex.obtenerPokemon(-1),
      /El Pokémon no está registrado/,
    );
  });

  test("Rechaza un movimiento inexistente", () => {
    assert.throws(
      () => pokedex.obtenerMovimiento(-1),
      /El movimiento no está registrado/,
    );
  });
});

// ============================================================
// POKEMON
// ============================================================

describe("Pokemon", () => {
  const casos = [
    {
      nombre: "Estadística con naturaleza neutra",
      naturaleza: Naturaleza.fuerte,
      sp: 0,
      esperado: 124,
    },
    {
      nombre: "Estadística con puntos de entrenamiento",
      naturaleza: Naturaleza.fuerte,
      sp: 32,
      esperado: 156,
    },
    {
      nombre: "Estadística con naturaleza favorable",
      naturaleza: Naturaleza.firme,
      sp: 0,
      esperado: 136,
    },
    {
      nombre: "Estadística con naturaleza desfavorable",
      naturaleza: Naturaleza.modesta,
      sp: 0,
      esperado: 111,
    },
  ];

  for (const caso of casos) {
    test(caso.nombre, () => {
      const pokemon = pokedex.obtenerPokemon(INFERNAPE);

      assert.equal(
        pokemon.calcularEstadistica(
          Estadistica.ataque,
          caso.sp,
          caso.naturaleza,
        ),
        caso.esperado,
      );
    });
  }
});

// ============================================================
// MOVIMIENTO
// ============================================================

describe("Movimiento", () => {
  test("Aplica STAB cuando el movimiento comparte tipo", () => {
    const atacante = pokedex.obtenerPokemon(INFERNAPE);
    const movimiento = pokedex.obtenerMovimiento(PUNIO_FUEGO);

    assert.equal(movimiento.calcularSTAB(atacante), 1.5);
  });

  test("No aplica STAB cuando el movimiento no comparte tipo", () => {
    const atacante = pokedex.obtenerPokemon(INFERNAPE);
    const movimiento = pokedex.obtenerMovimiento(PUNIO_TRUENO);

    assert.equal(movimiento.calcularSTAB(atacante), 1);
  });

  const casos = [
    {
      nombre: "Movimiento sin efecto",
      movimiento: PUNIO_TRUENO,
      esperado: 0,
    },
    {
      nombre: "Movimiento muy poco eficaz",
      movimiento: PUYA_NOCIVA,
      esperado: 0.25,
    },
    {
      nombre: "Movimiento poco eficaz",
      movimiento: PUNIO_FUEGO,
      esperado: 0.5,
    },
    {
      nombre: "Movimiento eficaz",
      movimiento: GARRA_UMBRIA,
      esperado: 1,
    },
    {
      nombre: "Movimiento muy eficaz",
      movimiento: A_BOCAJARRO,
      esperado: 2,
    },
    {
      nombre: "Movimiento supereficaz",
      movimiento: RAYO_SOLAR,
      esperado: 4,
    },
  ];

  for (const caso of casos) {
    test(caso.nombre, () => {
      const defensor = pokedex.obtenerPokemon(RHYPERIOR);
      const movimiento = pokedex.obtenerMovimiento(caso.movimiento);

      assert.equal(movimiento.calcularEfectividad(defensor), caso.esperado);
    });
  }
});

// ============================================================
// SITUACION DE COMBATE
// ============================================================

describe("SituacionCombate", () => {
  const casosInvalidos = [
    {
      nombre: "Rechaza SP negativos",
      sp: { ataque: -1 },
    },
    {
      nombre: "Rechaza SP no enteros",
      sp: { ataque: 1.5 },
    },
    {
      nombre: "Rechaza más de 32 SP en una estadística",
      sp: { ataque: 33 },
    },
    {
      nombre: "Rechaza más de 66 SP en total",
      sp: {
        ataque: 32,
        defensa: 32,
        velocidad: 3,
      },
    },
  ];

  for (const caso of casosInvalidos) {
    test(caso.nombre, () => {
      const situacion = crearSituacion(INFERNAPE, RHYPERIOR, A_BOCAJARRO);

      const configuracion = {
        ...configuracionBasica,
        sp: {
          ...configuracionBasica.sp,
          ...caso.sp,
        },
      };

      assert.throws(
        () => situacion.calcularRangoDanio(configuracion),
        RangeError,
      );
    });
  }

  test("Los puntos de entrenamiento modifican el daño", () => {
    const situacion = crearSituacion(INFERNAPE, RHYPERIOR, A_BOCAJARRO);

    const configuracion = {
      ...configuracionBasica,
      sp: {
        ...configuracionBasica.sp,
        ataque: 32,
      },
    };

    assert.deepEqual(situacion.calcularRangoDanio(configuracion), {
      minimo: 140,
      maximo: 168,
    });
  });

  test("Los puntos de entrenamiento del defensor reducen el daño", () => {
    const situacion = crearSituacion(INFERNAPE, RHYPERIOR, A_BOCAJARRO);

    const configuracionDefensor = {
      ...configuracionBasica,
      sp: {
        ...configuracionBasica.sp,
        defensa: 32,
      },
    };

    assert.deepEqual(
      situacion.calcularRangoDanio(configuracionBasica, configuracionDefensor),
      { minimo: 92, maximo: 110 },
    );
  });

  test("La naturaleza modifica el daño", () => {
    const situacion = crearSituacion(INFERNAPE, RHYPERIOR, A_BOCAJARRO);

    const configuracion = {
      ...configuracionBasica,
      naturaleza: Naturaleza.firme,
    };

    assert.deepEqual(situacion.calcularRangoDanio(configuracion), {
      minimo: 122,
      maximo: 146,
    });
  });

  test("La naturaleza del defensor modifica el daño", () => {
    const situacion = crearSituacion(INFERNAPE, RHYPERIOR, A_BOCAJARRO);

    const configuracionDefensor = {
      ...configuracionBasica,
      naturaleza: Naturaleza.osada,
    };

    assert.deepEqual(
      situacion.calcularRangoDanio(configuracionBasica, configuracionDefensor),
      { minimo: 102, maximo: 122 },
    );
  });

  test("Utiliza ataque especial y defensa especial", () => {
    const situacion = crearSituacion(RHYPERIOR, INFERNAPE, SURF);

    assert.deepEqual(situacion.calcularRangoDanio(), {
      minimo: 56,
      maximo: 68,
    });
  });
});

// ============================================================
// COLECCION DE SITUACIONES DE COMBATE
// ============================================================

describe("ColeccionSituacionesCombate", () => {
  test("Rechaza una situación duplicada", () => {
    const coleccion = new ColeccionSituacionesCombate(pokedex);

    coleccion.registrarSituacion(COMBATE, INFERNAPE, RHYPERIOR, A_BOCAJARRO);

    assert.throws(
      () =>
        coleccion.registrarSituacion(
          COMBATE,
          INFERNAPE,
          RHYPERIOR,
          A_BOCAJARRO,
        ),
      /La situación ya está registrada/,
    );
  });

  test("Rechaza el cálculo de una situación inexistente", () => {
    const coleccion = new ColeccionSituacionesCombate(pokedex);

    assert.throws(
      () => coleccion.calcularRangoDanio("inexistente"),
      /La situación de combate no existe/,
    );
  });

  test("Rechaza un movimiento que el atacante no puede aprender", () => {
    const coleccion = new ColeccionSituacionesCombate(pokedex);

    assert.throws(
      () => coleccion.registrarSituacion(COMBATE, INFERNAPE, RHYPERIOR, SURF),
      /El atacante no puede aprender ese movimiento/,
    );
  });
});
