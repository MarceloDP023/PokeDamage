import { mkdir, writeFile } from "node:fs/promises";

const origen =
  "https://raw.githubusercontent.com/PokeAPI/pokeapi/master/data/v2/csv";
const destino = "test/datos_prueba/pokeapi";

const pokemonIds = ["392", "464"]; // Infernape y Rhyperior


const movimientosIds = ["7", "9", "370", "421"];

const filtros = {
    "pokemon.csv": (fila) =>
        pokemonIds.includes(fila[0]),

    "pokemon_stats.csv": (fila) =>
        pokemonIds.includes(fila[0]),

    "pokemon_types.csv": (fila) =>
        pokemonIds.includes(fila[0]),

    "moves.csv": (fila) =>
        movimientosIds.includes(fila[0]),

    "pokemon_moves.csv": (fila) =>
        pokemonIds.includes(fila[0]) &&
        movimientosIds.includes(fila[2]),
};


await mkdir(destino, { recursive: true });

for (const [archivo, filtro] of Object.entries(filtros)) {
  const respuesta = await fetch(`${origen}/${archivo}`);
  if (!respuesta.ok) throw new Error(`No se pudo descargar ${archivo}`);

  const lineas = (await respuesta.text()).trim().split(/\r?\n/);
  const seleccionadas = lineas
    .slice(1)
    .filter((linea) => filtro(linea.split(",")));

  if (seleccionadas.length === 0)
    throw new Error(`No se encontraron datos en ${archivo}`);

  await writeFile(
    `${destino}/${archivo}`,
    [lineas[0], ...seleccionadas].join("\n") + "\n",
  );
  console.log(`${archivo}: ${seleccionadas.length} registros extraídos`);
}
