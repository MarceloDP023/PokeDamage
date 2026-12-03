import { Pokemon } from "./pokemon.ts";
import { Movimiento, CategoriaMovimiento } from "./movimiento.ts";
import { Tipo } from "./tipos.ts";

export class Pokedex {
  private static readonly pokemon = new Map<number, Pokemon>();
  private static readonly movimientos = new Map<number, Movimiento>();

  private constructor() {}

  static registrarMovimiento(
    id: number,
    nombre: string,
    tipo: Tipo,
    potencia: number,
    precision: number,
    categoria: CategoriaMovimiento,
  ): void {
    if (this.movimientos.has(id))
      throw new Error("El movimiento ya está registrado");

    this.movimientos.set(
      id,
      new Movimiento(id, nombre, tipo, potencia, precision, categoria),
    );
  }

  static registrarPokemon(
    id: number,
    nombre: string,
    vida: number,
    ataque: number,
    ataque_especial: number,
    defensa: number,
    defensa_especial: number,
    velocidad: number,
    tipo_1: Tipo,
    tipo_2: Tipo | undefined,
    movimientos: number[],
  ): void {
    if (this.pokemon.has(id)) throw new Error("El Pokémon ya está registrado");

    if (movimientos.some((id) => !this.movimientos.has(id)))
      throw new Error("El Pokémon contiene movimientos desconocidos");

    this.pokemon.set(
      id,
      new Pokemon(
        id,
        nombre,
        vida,
        ataque,
        ataque_especial,
        defensa,
        defensa_especial,
        velocidad,
        tipo_1,
        tipo_2,
        movimientos,
      ),
    );
  }

  static obtenerPokemon(id: number): Pokemon {
    const pokemon = this.pokemon.get(id);

    if (!pokemon) throw new Error("El Pokémon no está registrado");

    return pokemon;
  }

  static obtenerMovimiento(id: number): Movimiento {
    const movimiento = this.movimientos.get(id);

    if (!movimiento) throw new Error("El movimiento no está registrado");

    return movimiento;
  }

  static puedeAprenderMovimiento(
    idPokemon: number,
    idMovimiento: number,
  ): boolean {
    return this.obtenerPokemon(idPokemon).movimientos.includes(idMovimiento);
  }
}
