import { readFileSync } from "node:fs";
import { join } from "node:path";
import { Pokedex } from "../modelo/pokedex.ts";
import { Tipo } from "../modelo/tipos.ts";
import { CategoriaMovimiento } from "../modelo/movimiento.ts";

const tiposPokeAPI: Tipo[] = [
  Tipo.normal,
  Tipo.lucha,
  Tipo.volador,
  Tipo.veneno,
  Tipo.tierra,
  Tipo.roca,
  Tipo.bicho,
  Tipo.fantasma,
  Tipo.acero,
  Tipo.fuego,
  Tipo.agua,
  Tipo.planta,
  Tipo.electrico,
  Tipo.psiquico,
  Tipo.hielo,
  Tipo.dragon,
  Tipo.siniestro,
  Tipo.hada,
];

function leerCSV(ruta: string, archivo: string): string[][] {
  return readFileSync(join(ruta, archivo), "utf8")
    .trim()
    .split(/\r?\n/)
    .slice(1)
    .map((linea) => linea.split(","));
}

function obtenerTipo(id: number): Tipo {
  const tipo = tiposPokeAPI[id - 1];

  if (tipo === undefined) throw new Error(`Tipo desconocido: ${id}`);

  return tipo;
}

export function cargarPokedex(ruta: string): Pokedex {
  const pokedex = new Pokedex();

  const movimientos = leerCSV(ruta, "moves.csv");
  const pokemon = leerCSV(ruta, "pokemon.csv");
  const estadisticas = leerCSV(ruta, "pokemon_stats.csv");
  const tipos = leerCSV(ruta, "pokemon_types.csv");
  const aprendibles = leerCSV(ruta, "pokemon_moves.csv");

  for (const fila of movimientos) {
    const categoria = Number(fila[9]);

    if (categoria !== 2 && categoria !== 3) continue;

    pokedex.registrarMovimiento(
      Number(fila[0]),
      fila[1],
      obtenerTipo(Number(fila[3])),
      Number(fila[4]),
      Number(fila[6]),
      categoria === 2
        ? CategoriaMovimiento.fisico
        : CategoriaMovimiento.especial,
    );
  }

  for (const fila of pokemon) {
    const id = fila[0];

    const stats = estadisticas.filter((f) => f[0] === id);

    const valor = (statId: number): number => {
      const dato = stats.find((f) => Number(f[1]) === statId);

      if (!dato) throw new Error(`Estadística ${statId} no encontrada`);

      return Number(dato[2]);
    };

    const tiposPokemon = tipos
      .filter((f) => f[0] === id)
      .sort((a, b) => Number(a[2]) - Number(b[2]))
      .map((f) => obtenerTipo(Number(f[1])));

    const movimientosPokemon = [
      ...new Set(
        aprendibles.filter((f) => f[0] === id).map((f) => Number(f[2])),
      ),
    ];

    pokedex.registrarPokemon(
      Number(id),
      fila[1],
      valor(1),
      valor(2),
      valor(4),
      valor(3),
      valor(5),
      valor(6),
      tiposPokemon[0],
      tiposPokemon[1],
      movimientosPokemon,
    );
  }

  return pokedex;
}
