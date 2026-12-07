import { Pokemon } from "./pokemon.ts";
import { Movimiento, CategoriaMovimiento } from "./movimiento.ts";
import { Clima } from "./clima.ts";
import { Naturaleza, Estadistica } from "./naturaleza.ts";

// Restricciones de los puntos de entrenamiento
const SP_MINIMOS = 0;
const SP_MAXIMOS = 32;
const SP_TOTALES_MAXIMOS = 66;

// Fórmula de daño base para Pokémon de nivel 50
const FACTOR_NIVEL = 22;
const DIVISOR_DANIO = 50;
const BONIFICACION_DANIO = 2;

// Factor aleatorio
const PORCENTAJE_MINIMO_DANIO = 85;
const PORCENTAJE_MAXIMO_DANIO = 100;
const PORCENTAJE_TOTAL = 100;

// Redondeo
const AJUSTE_REDONDEO = 0.5;

type PuntosEntrenamiento = {
  vida: number;
  ataque: number;
  ataque_especial: number;
  defensa: number;
  defensa_especial: number;
  velocidad: number;
};

export type ConfiguracionPokemon = {
  naturaleza: Naturaleza;
  sp: PuntosEntrenamiento;
};

const configuracionBasica: ConfiguracionPokemon = {
  naturaleza: Naturaleza.fuerte,
  sp: {
    vida: SP_MINIMOS,
    ataque: SP_MINIMOS,
    ataque_especial: SP_MINIMOS,
    defensa: SP_MINIMOS,
    defensa_especial: SP_MINIMOS,
    velocidad: SP_MINIMOS,
  },
};

export class SituacionCombate {
  readonly pokemon_atacante: Pokemon;
  readonly pokemon_defensor: Pokemon;
  readonly movimiento: Movimiento;
  readonly clima: Clima;

  constructor(
    pokemon_atacante: Pokemon,
    pokemon_defensor: Pokemon,
    movimiento: Movimiento,
    clima: Clima,
  ) {
    this.pokemon_atacante = pokemon_atacante;
    this.pokemon_defensor = pokemon_defensor;
    this.movimiento = movimiento;
    this.clima = clima;
  }

  private validarSP(sp: PuntosEntrenamiento): void {
    const puntos = Object.values(sp);

    if (
      puntos.some(
        (p) => !Number.isInteger(p) || p < SP_MINIMOS || p > SP_MAXIMOS,
      ) ||
      puntos.reduce((total, p) => total + p, 0) > SP_TOTALES_MAXIMOS
    ) {
      throw new RangeError("Distribución de puntos de entrenamiento no válida");
    }
  }

  private redondearDanio(valor: number): number {
    return Math.ceil(valor - AJUSTE_REDONDEO);
  }

  private calcularDanioBase(
    configuracionAtacante: ConfiguracionPokemon,
    configuracionDefensor: ConfiguracionPokemon,
  ): number {
    const esFisico = this.movimiento.categoria === CategoriaMovimiento.fisico;

    const ataque = this.pokemon_atacante.calcularEstadistica(
      esFisico ? Estadistica.ataque : Estadistica.ataque_especial,
      esFisico
        ? configuracionAtacante.sp.ataque
        : configuracionAtacante.sp.ataque_especial,
      configuracionAtacante.naturaleza,
    );

    const defensa = this.pokemon_defensor.calcularEstadistica(
      esFisico ? Estadistica.defensa : Estadistica.defensa_especial,
      esFisico
        ? configuracionDefensor.sp.defensa
        : configuracionDefensor.sp.defensa_especial,
      configuracionDefensor.naturaleza,
    );

    return (
      Math.floor(
        Math.floor(
          (FACTOR_NIVEL * this.movimiento.potencia * ataque) / defensa,
        ) / DIVISOR_DANIO,
      ) + BONIFICACION_DANIO
    );
  }

  private calcularDanioFinal(danioBase: number, porcentaje: number): number {
    const efectividad = this.movimiento.calcularEfectividad(
      this.pokemon_defensor,
    );

    const stab = this.movimiento.calcularSTAB(this.pokemon_atacante);

    let danio = Math.floor((danioBase * porcentaje) / PORCENTAJE_TOTAL);

    danio = this.redondearDanio(danio * stab);

    return Math.floor(danio * efectividad);
  }

  calcularRangoDanio(
    configuracionAtacante: ConfiguracionPokemon = configuracionBasica,
    configuracionDefensor: ConfiguracionPokemon = configuracionBasica,
  ): { minimo: number; maximo: number } {
    this.validarSP(configuracionAtacante.sp);
    this.validarSP(configuracionDefensor.sp);

    const danioBase = this.calcularDanioBase(
      configuracionAtacante,
      configuracionDefensor,
    );

    return {
      minimo: this.calcularDanioFinal(danioBase, PORCENTAJE_MINIMO_DANIO),
      maximo: this.calcularDanioFinal(danioBase, PORCENTAJE_MAXIMO_DANIO),
    };
  }
}
