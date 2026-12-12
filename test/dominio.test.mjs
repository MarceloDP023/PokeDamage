import { describe, test, expect } from "bun:test";

import { cargarPokedex } from "../src/datos/datos_pokemon.ts";
import { ColeccionSituacionesCombate } from "../src/modelo/coleccion_situaciones_combate.ts";
import { SituacionCombate } from "../src/modelo/situacion_de_combate.ts";
import { Naturaleza, Estadistica } from "../src/modelo/naturaleza.ts";
import { Tipo } from "../src/modelo/tipos.ts";
import { fileURLToPath } from "node:url";
import { Pokedex } from "../src/modelo/pokedex.ts";
import { CategoriaMovimiento } from "../src/modelo/movimiento.ts";

const pokedex = cargarPokedex(
  fileURLToPath(new URL("./datos_prueba/pokeapi", import.meta.url)),
);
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
const PATADA_BAJA = 67;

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
  );
}

// ============================================================
// POKEDEX
// ============================================================
// Añado esta línea para poner outdated el comnetario

describe("Pokedex", () => {
  test("Rechaza un movimiento duplicado", () => {
    const pokedex = new Pokedex();

    pokedex.registrarMovimiento(
      PUNIO_FUEGO,
      "fire-punch",
      Tipo.fuego,
      75,
      100,
      CategoriaMovimiento.fisico,
    );

    expect(() =>
      pokedex.registrarMovimiento(
        PUNIO_FUEGO,
        "fire-punch",
        Tipo.fuego,
        75,
        100,
        CategoriaMovimiento.fisico,
      ),
    ).toThrow(/El movimiento ya está registrado/);
  });

  test("Rechaza un Pokémon duplicado", () => {
    const pokedex = new Pokedex();

    pokedex.registrarPokemon(
      INFERNAPE,
      "infernape",
      76,
      104,
      104,
      71,
      71,
      108,
      Tipo.fuego,
      Tipo.lucha,
      [],
    );

    expect(() =>
      pokedex.registrarPokemon(
        INFERNAPE,
        "infernape",
        76,
        104,
        104,
        71,
        71,
        108,
        Tipo.fuego,
        Tipo.lucha,
        [],
      ),
    ).toThrow(/El Pokémon ya está registrado/);
  });

  test("Contiene los datos de referencia de Infernape", () => {
    const pokemon = pokedex.obtenerPokemon(INFERNAPE);

    expect(pokemon.ataque).toBe(104);
    expect(pokemon.tipo_1).toBe(Tipo.fuego);
    expect(pokemon.tipo_2).toBe(Tipo.lucha);
  });

  test("Infernape puede aprender A Bocajarro", () => {
    expect(pokedex.puedeAprenderMovimiento(INFERNAPE, A_BOCAJARRO)).toBe(true);
  });

  test("Rechaza un Pokémon inexistente", () => {
    expect(() => pokedex.obtenerPokemon(-1)).toThrow(
      /El Pokémon no está registrado/,
    );
  });

  test("Rechaza un movimiento inexistente", () => {
    expect(() => pokedex.obtenerMovimiento(-1)).toThrow(
      /El movimiento no está registrado/,
    );
  });

  test("Descarta movimientos sin potencia definida", () => {
    expect(() => pokedex.obtenerMovimiento(PATADA_BAJA)).toThrow(
      /El movimiento no está registrado/,
    );

    expect(pokedex.puedeAprenderMovimiento(INFERNAPE, PATADA_BAJA)).toBe(false);
  });

  test("Rechaza un Pokémon con movimientos desconocidos", () => {
    const pokedex = new Pokedex();

    expect(() =>
      pokedex.registrarPokemon(
        INFERNAPE,
        "infernape",
        76,
        104,
        104,
        71,
        71,
        108,
        Tipo.fuego,
        Tipo.lucha,
        [A_BOCAJARRO],
      ),
    ).toThrow(/El Pokémon contiene movimientos desconocidos/);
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

      expect(
        pokemon.calcularEstadistica(
          Estadistica.ataque,
          caso.sp,
          caso.naturaleza,
        ),
      ).toBe(caso.esperado);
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

    expect(movimiento.calcularSTAB(atacante)).toBe(1.5);
  });

  test("No aplica STAB cuando el movimiento no comparte tipo", () => {
    const atacante = pokedex.obtenerPokemon(INFERNAPE);
    const movimiento = pokedex.obtenerMovimiento(PUNIO_TRUENO);

    expect(movimiento.calcularSTAB(atacante)).toBe(1);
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

      expect(movimiento.calcularEfectividad(defensor)).toBe(caso.esperado);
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

      expect(() => situacion.calcularRangoDanio(configuracion)).toThrow(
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

    expect(situacion.calcularRangoDanio(configuracion)).toStrictEqual({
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

    expect(
      situacion.calcularRangoDanio(configuracionBasica, configuracionDefensor),
    ).toStrictEqual({ minimo: 92, maximo: 110 });
  });

  test("La naturaleza modifica el daño", () => {
    const situacion = crearSituacion(INFERNAPE, RHYPERIOR, A_BOCAJARRO);

    const configuracion = {
      ...configuracionBasica,
      naturaleza: Naturaleza.firme,
    };

    expect(situacion.calcularRangoDanio(configuracion)).toStrictEqual({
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

    expect(
      situacion.calcularRangoDanio(configuracionBasica, configuracionDefensor),
    ).toStrictEqual({ minimo: 102, maximo: 122 });
  });

  test("Utiliza ataque especial y defensa especial", () => {
    const situacion = crearSituacion(RHYPERIOR, INFERNAPE, SURF);

    expect(situacion.calcularRangoDanio()).toStrictEqual({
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

    expect(() =>
      coleccion.registrarSituacion(COMBATE, INFERNAPE, RHYPERIOR, A_BOCAJARRO),
    ).toThrow(/La situación ya está registrada/);
  });

  test("Rechaza el cálculo de una situación inexistente", () => {
    const coleccion = new ColeccionSituacionesCombate(pokedex);

    expect(() => coleccion.calcularRangoDanio("inexistente")).toThrow(
      /La situación de combate no existe/,
    );
  });

  test("Rechaza un movimiento que el atacante no puede aprender", () => {
    const coleccion = new ColeccionSituacionesCombate(pokedex);

    expect(() =>
      coleccion.registrarSituacion(COMBATE, INFERNAPE, RHYPERIOR, SURF),
    ).toThrow(/El atacante no puede aprender ese movimiento/);
  });
});
