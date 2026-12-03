import { Pokedex } from "./pokedex.ts";
import { SituacionCombate } from "./situacion_de_combate.ts";
import { CategoriaMovimiento } from "./movimiento.ts";
import { Tipo, calcularEfectividad } from "./tipos.ts";
import { Clima } from "./clima.ts";
import {
  Naturaleza,
  Estadistica,
  multiplicadorNaturaleza,
} from "./naturaleza.ts";

// Restricciones de los puntos de entrenamiento
const SP_MINIMOS = 0;
const SP_MAXIMOS = 32;
const SP_TOTALES_MAXIMOS = 66;

// Cálculo de estadísticas
const BONIFICACION_ESTADISTICA = 20;

// Fórmula de daño base
const NIVEL_POKEMON = 50;
const FACTOR_NIVEL = 2;
const DIVISOR_NIVEL = 5;
const BONIFICACION_NIVEL = 2;
const DIVISOR_DANIO = 50;
const BONIFICACION_DANIO = 2;

// Modificadores del daño
const MULTIPLICADOR_NEUTRO = 1;
const MULTIPLICADOR_STAB = 1.5;
const MULTIPLICADOR_CLIMA_FAVORABLE = 1.5;
const MULTIPLICADOR_CLIMA_DESFAVORABLE = 0.5;
const MULTIPLICADOR_QUEMADURA = 0.5;
const EFECTIVIDAD_INMUNE = 0;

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
  quemado: boolean;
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
  quemado: false,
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

  private calcularEstadistica(
    base: number,
    sp: number,
    naturaleza: Naturaleza,
    estadistica: Estadistica,
  ): number {
    return Math.floor(
      (base + sp + BONIFICACION_ESTADISTICA) *
        multiplicadorNaturaleza(naturaleza, estadistica),
    );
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

    const ataque = this.calcularEstadistica(
      esFisico ? atacante.ataque : atacante.ataque_especial,
      esFisico
        ? configuracionAtacante.sp.ataque
        : configuracionAtacante.sp.ataque_especial,
      configuracionAtacante.naturaleza,
      esFisico ? Estadistica.ataque : Estadistica.ataque_especial,
    );

    const defensa = this.calcularEstadistica(
      esFisico ? defensor.defensa : defensor.defensa_especial,
      esFisico
        ? configuracionDefensor.sp.defensa
        : configuracionDefensor.sp.defensa_especial,
      configuracionDefensor.naturaleza,
      esFisico ? Estadistica.defensa : Estadistica.defensa_especial,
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
    quemado: boolean,
  ): number {
    const atacante = situacion.pokemon_atacante;
    const defensor = situacion.pokemon_defensor;
    const movimiento = situacion.movimiento;

    const efectividad = calcularEfectividad(
      movimiento.tipoMov,
      defensor.tipo_1,
      defensor.tipo_2,
    );

    if (efectividad === EFECTIVIDAD_INMUNE) return 0;

    const stab =
      movimiento.tipoMov === atacante.tipo_1 ||
      movimiento.tipoMov === atacante.tipo_2
        ? MULTIPLICADOR_STAB
        : MULTIPLICADOR_NEUTRO;

    let clima = MULTIPLICADOR_NEUTRO;

    if (situacion.clima === Clima.soleado) {
      if (movimiento.tipoMov === Tipo.fuego)
        clima = MULTIPLICADOR_CLIMA_FAVORABLE;

      if (movimiento.tipoMov === Tipo.agua)
        clima = MULTIPLICADOR_CLIMA_DESFAVORABLE;
    } else if (situacion.clima === Clima.lluvioso) {
      if (movimiento.tipoMov === Tipo.fuego)
        clima = MULTIPLICADOR_CLIMA_DESFAVORABLE;

      if (movimiento.tipoMov === Tipo.agua)
        clima = MULTIPLICADOR_CLIMA_FAVORABLE;
    }

    let danio = danioBase;

    danio = this.redondearDanio(danio * clima);

    danio = Math.floor((danio * porcentaje) / PORCENTAJE_TOTAL);

    danio = this.redondearDanio(danio * stab);

    danio = Math.floor(danio * efectividad);

    if (quemado && movimiento.categoria === CategoriaMovimiento.fisico) {
      danio = Math.floor(danio * MULTIPLICADOR_QUEMADURA);
    }

    return danio;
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
        configuracionAtacante.quemado,
      ),
      maximo: this.calcularDanioFinal(
        situacion,
        danioBase,
        PORCENTAJE_MAXIMO_DANIO,
        configuracionAtacante.quemado,
      ),
    };
  }
}
