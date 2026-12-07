import { describe, test } from "node:test";
import assert from "node:assert/strict";

import { cargarPokedex } from "../src/datos/datos_pokemon.ts";
import { ColeccionSituacionesCombate } from "../src/modelo/coleccion_situaciones_combate.ts";
import { Naturaleza } from "../src/modelo/naturaleza.ts";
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

// Identificador de la situación
const COMBATE = "combate1";

// Configuración básica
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

// Preparación de situaciones de prueba
function crearCombate(atacante, defensor, movimiento, clima = Clima.neutral) {
  const coleccion = new ColeccionSituacionesCombate(pokedex);

  coleccion.registrarSituacion(COMBATE, atacante, defensor, movimiento, clima);

  return coleccion;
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
// SITUACIONES DE COMBATE
// ============================================================

describe("Situaciones de combate", () => {
  test("Rechaza una situación duplicada", () => {
    const coleccion = crearCombate(INFERNAPE, RHYPERIOR, A_BOCAJARRO);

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

// ============================================================
// PUNTOS DE ENTRENAMIENTO
// ============================================================

describe("Puntos de entrenamiento", () => {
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
      const coleccion = crearCombate(INFERNAPE, RHYPERIOR, A_BOCAJARRO);

      const configuracion = {
        ...configuracionBasica,
        sp: {
          ...configuracionBasica.sp,
          ...caso.sp,
        },
      };

      assert.throws(
        () => coleccion.calcularRangoDanio(COMBATE, configuracion),
        RangeError,
      );
    });
  }

  test("Los puntos de entrenamiento modifican el daño", () => {
    const coleccion = crearCombate(INFERNAPE, RHYPERIOR, A_BOCAJARRO);

    const configuracion = {
      ...configuracionBasica,
      sp: {
        ...configuracionBasica.sp,
        ataque: 32,
      },
    };

    assert.deepEqual(coleccion.calcularRangoDanio(COMBATE, configuracion), {
      minimo: 140,
      maximo: 168,
    });
  });
});

// ============================================================
// NATURALEZA
// ============================================================

describe("Naturaleza", () => {
  test("La naturaleza modifica el daño", () => {
    const coleccion = crearCombate(INFERNAPE, RHYPERIOR, A_BOCAJARRO);

    const configuracion = {
      ...configuracionBasica,
      naturaleza: Naturaleza.firme,
    };

    assert.deepEqual(coleccion.calcularRangoDanio(COMBATE, configuracion), {
      minimo: 122,
      maximo: 146,
    });
  });
});

// ============================================================
// CATEGORÍA DEL MOVIMIENTO
// ============================================================

describe("Categoría del movimiento", () => {
  test("Utiliza ataque especial y defensa especial", () => {
    const coleccion = crearCombate(RHYPERIOR, INFERNAPE, SURF);

    assert.deepEqual(coleccion.calcularRangoDanio(COMBATE), {
      minimo: 56,
      maximo: 68,
    });
  });
});

// ============================================================
// EFECTIVIDAD ENTRE TIPOS
// ============================================================

describe("Efectividad entre tipos", () => {
  const casos = [
    {
      nombre: "Aplica efectividad cuádruple",
      movimiento: RAYO_SOLAR,
      esperado: { minimo: 300, maximo: 356 },
    },
    {
      nombre: "Aplica resistencia doble",
      movimiento: PUYA_NOCIVA,
      esperado: { minimo: 6, maximo: 7 },
    },
  ];

  for (const caso of casos) {
    test(caso.nombre, () => {
      const coleccion = crearCombate(INFERNAPE, RHYPERIOR, caso.movimiento);

      assert.deepEqual(coleccion.calcularRangoDanio(COMBATE), caso.esperado);
    });
  }
});

// ============================================================
// CLIMA
// ============================================================

describe("Clima", () => {
  const casos = [
    {
      nombre: "El clima soleado aumenta el daño de fuego",
      clima: Clima.soleado,
      esperado: { minimo: 27, maximo: 32 },
    },
    {
      nombre: "El clima lluvioso reduce el daño de fuego",
      clima: Clima.lluvioso,
      esperado: { minimo: 8, maximo: 10 },
    },
  ];

  for (const caso of casos) {
    test(caso.nombre, () => {
      const coleccion = crearCombate(
        INFERNAPE,
        RHYPERIOR,
        PUNIO_FUEGO,
        caso.clima,
      );

      assert.deepEqual(coleccion.calcularRangoDanio(COMBATE), caso.esperado);
    });
  }
});

// ============================================================
// QUEMADURA
// ============================================================

describe("Quemadura", () => {
  const configuracionQuemado = {
    ...configuracionBasica,
    quemado: true,
  };

  test("La quemadura reduce el daño físico", () => {
    const coleccion = crearCombate(RHYPERIOR, INFERNAPE, PUNIO_TRUENO);

    assert.deepEqual(
      coleccion.calcularRangoDanio(COMBATE, configuracionQuemado),
      { minimo: 25, maximo: 30 },
    );
  });

  test("La quemadura no reduce el daño especial", () => {
    const coleccion = crearCombate(RHYPERIOR, INFERNAPE, SURF);

    assert.deepEqual(
      coleccion.calcularRangoDanio(COMBATE, configuracionQuemado),
      { minimo: 56, maximo: 68 },
    );
  });
});
