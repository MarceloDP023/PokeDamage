import { Pokedex } from "./pokedex.ts";
import { SituacionCombate } from "./situacion_de_combate.ts";
import { CategoriaMovimiento } from "./movimiento.ts";
import { calcularEfectividad } from "./tipos.ts";
import { Clima } from "./clima.ts";
import { Naturaleza, Estadistica } from "./naturaleza.ts";
// Restricciones de los puntos de entrenamiento
const SP_MINIMOS = 0;
const SP_MAXIMOS = 32;
const SP_TOTALES_MAXIMOS = 66;

// Fórmula de daño base
const NIVEL_POKEMON = 50;
const FACTOR_NIVEL = 2;
const DIVISOR_NIVEL = 5;
const BONIFICACION_NIVEL = 2;
const DIVISOR_DANIO = 50;
const BONIFICACION_DANIO = 2;

// Factor aleatorio
const PORCENTAJE_MINIMO_DANIO = 85;
const PORCENTAJE_MAXIMO_DANIO = 100;
const PORCENTAJE_TOTAL = 100;

// Redondeo de Pokémon
const AJUSTE_REDONDEO = 0.5;

type PuntosEntrenamiento = {
  vida: number;
  ataque: number;
  ataque_especial: number;
  defensa: number;
  defensa_especial: number;
  velocidad: number;
};

type ConfiguracionPokemon = {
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
    situacion: SituacionCombate,
    configuracionAtacante: ConfiguracionPokemon,
    configuracionDefensor: ConfiguracionPokemon,
  ): number {
    const atacante = situacion.pokemon_atacante;
    const defensor = situacion.pokemon_defensor;
    const movimiento = situacion.movimiento;

    const esFisico = movimiento.categoria === CategoriaMovimiento.fisico;

    const ataque = atacante.calcularEstadistica(
      esFisico ? Estadistica.ataque : Estadistica.ataque_especial,
      esFisico
        ? configuracionAtacante.sp.ataque
        : configuracionAtacante.sp.ataque_especial,
      configuracionAtacante.naturaleza,
    );

    const defensa = defensor.calcularEstadistica(
      esFisico ? Estadistica.defensa : Estadistica.defensa_especial,
      esFisico
        ? configuracionDefensor.sp.defensa
        : configuracionDefensor.sp.defensa_especial,
      configuracionDefensor.naturaleza,
    );

    const factorNivel =
      Math.floor((FACTOR_NIVEL * NIVEL_POKEMON) / DIVISOR_NIVEL) +
      BONIFICACION_NIVEL;

    return (
      Math.floor(
        Math.floor((factorNivel * movimiento.potencia * ataque) / defensa) /
          DIVISOR_DANIO,
      ) + BONIFICACION_DANIO
    );
  }

  private calcularDanioFinal(
    situacion: SituacionCombate,
    danioBase: number,
    porcentaje: number,
  ): number {
    const movimiento = situacion.movimiento;

    const efectividad = movimiento.calcularEfectividad(
      situacion.pokemon_defensor,
    );

    const stab = movimiento.calcularSTAB(situacion.pokemon_atacante);

    let danio = Math.floor((danioBase * porcentaje) / PORCENTAJE_TOTAL);

    danio = this.redondearDanio(danio * stab);

    return Math.floor(danio * efectividad);
  }

  calcularRangoDanio(
    id: string,
    configuracionAtacante: ConfiguracionPokemon = configuracionBasica,
    configuracionDefensor: ConfiguracionPokemon = configuracionBasica,
  ): { minimo: number; maximo: number } {
    const situacion = this.obtenerSituacion(id);

    this.validarSP(configuracionAtacante.sp);
    this.validarSP(configuracionDefensor.sp);

    const danioBase = this.calcularDanioBase(
      situacion,
      configuracionAtacante,
      configuracionDefensor,
    );

    return {
      minimo: this.calcularDanioFinal(
        situacion,
        danioBase,
        PORCENTAJE_MINIMO_DANIO,
      ),
      maximo: this.calcularDanioFinal(
        situacion,
        danioBase,
        PORCENTAJE_MAXIMO_DANIO,
      ),
    };
  }
}
