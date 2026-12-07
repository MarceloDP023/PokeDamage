import { Pokedex } from "./pokedex.ts";
import {
  SituacionCombate,
  type ConfiguracionPokemon,
} from "./situacion_de_combate.ts";
import { Clima } from "./clima.ts";

export class ColeccionSituacionesCombate {
  private readonly coleccionDeSituaciones = new Map<string, SituacionCombate>();

  constructor(private readonly pokedex: Pokedex) {}

  registrarSituacion(
    id: string,
    idAtacante: number,
    idDefensor: number,
    idMovimiento: number,
    clima: Clima = Clima.neutral,
  ): void {
    if (this.coleccionDeSituaciones.has(id))
      throw new Error("La situación ya está registrada");

    const atacante = this.pokedex.obtenerPokemon(idAtacante);
    const defensor = this.pokedex.obtenerPokemon(idDefensor);
    const movimiento = this.pokedex.obtenerMovimiento(idMovimiento);

    if (!this.pokedex.puedeAprenderMovimiento(idAtacante, idMovimiento))
      throw new Error("El atacante no puede aprender ese movimiento");

    this.coleccionDeSituaciones.set(
      id,
      new SituacionCombate(atacante, defensor, movimiento, clima),
    );
  }

  private obtenerSituacion(id: string): SituacionCombate {
    const situacion = this.coleccionDeSituaciones.get(id);

    if (!situacion) throw new Error("La situación de combate no existe");

    return situacion;
  }

  calcularRangoDanio(
    id: string,
    configuracionAtacante?: ConfiguracionPokemon,
    configuracionDefensor?: ConfiguracionPokemon,
  ): { minimo: number; maximo: number } {
    const situacion = this.obtenerSituacion(id);

    return situacion.calcularRangoDanio(
      configuracionAtacante,
      configuracionDefensor,
    );
  }
}
