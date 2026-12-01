
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { Tipo } from '../modelo/tipos.ts';
import { Movimiento, CategoriaMovimiento } from '../modelo/movimiento.ts';

const ruta = join(process.cwd(), 'test', 'datos_prueba', 'pokeapi');

function leerCSV(archivo: string): string[][] {
    return readFileSync(join(ruta, archivo), 'utf8')
        .trim().split(/\r?\n/).slice(1)
        .map(linea => linea.split(','));
}

export function obtenerEstadisticasBase(nombre: string) {
    const pokemon = leerCSV('pokemon.csv').find(fila => fila[1] === nombre);
    if (!pokemon) throw new Error(`Pokémon no encontrado: ${nombre}`);

    const estadisticas = leerCSV('pokemon_stats.csv').filter(fila => fila[0] === pokemon[0]);
    const valor = (id: number) => {
        const dato = estadisticas.find(fila => Number(fila[1]) === id);
        if (!dato) throw new Error(`Estadística ${id} no encontrada`);
        return Number(dato[2]);
    };

    return {
        vida: valor(1),
        ataque: valor(2),
        defensa: valor(3),
        ataque_especial: valor(4),
        defensa_especial: valor(5),
        velocidad: valor(6)
    };
}

export function obtenerMovimiento(nombre: string, tipo: Tipo): Movimiento {
    const fila = leerCSV('moves.csv').find(fila => fila[1] === nombre);
    if (!fila) throw new Error(`Movimiento no encontrado: ${nombre}`);

    const categoria = Number(fila[9]) === 2
        ? CategoriaMovimiento.fisico
        : CategoriaMovimiento.especial;

    return new Movimiento(tipo, Number(fila[4]), Number(fila[6]), categoria);
}


