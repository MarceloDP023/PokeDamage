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
    vida: 0,
    ataque: 0,
    ataque_especial: 0,
    defensa: 0,
    defensa_especial: 0,
    velocidad: 0,
  },
  quemado: false,
};

export class ColeccionSituacionesCombate {
  private readonly coleccionDeSituaciones = new Map<string, SituacionCombate>();

  registrarSituacion(
    id: string,
    idAtacante: number,
    idDefensor: number,
    idMovimiento: number,
    clima: Clima = Clima.neutral,
  ): void {
    if (this.coleccionDeSituaciones.has(id))
      throw new Error("La situación ya está registrada");

    const atacante = Pokedex.obtenerPokemon(idAtacante);
    const defensor = Pokedex.obtenerPokemon(idDefensor);
    const movimiento = Pokedex.obtenerMovimiento(idMovimiento);

    if (!Pokedex.puedeAprenderMovimiento(idAtacante, idMovimiento))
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
      puntos.some((p) => !Number.isInteger(p) || p < 0 || p > 32) ||
      puntos.reduce((total, p) => total + p, 0) > 66
    ) {
      throw new RangeError("Distribución de puntos de entrenamiento no válida");
    }
  }

  private calcularEstadistica(
    base: number,
    sp: number,
    naturaleza: Naturaleza,
    estadistica: Estadistica,
  ): number {
    return Math.floor(
      (base + sp + 20) * multiplicadorNaturaleza(naturaleza, estadistica),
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

    return (
      Math.floor(
        Math.floor((22 * movimiento.potencia * ataque) / defensa) / 50,
      ) + 2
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

    if (efectividad === 0) return 0;

    const stab =
      movimiento.tipoMov === atacante.tipo_1 ||
      movimiento.tipoMov === atacante.tipo_2
        ? 1.5
        : 1;

    let clima = 1;

    if (situacion.clima === Clima.soleado) {
      if (movimiento.tipoMov === Tipo.fuego) clima = 1.5;
      if (movimiento.tipoMov === Tipo.agua) clima = 0.5;
    } else if (situacion.clima === Clima.lluvioso) {
      if (movimiento.tipoMov === Tipo.fuego) clima = 0.5;
      if (movimiento.tipoMov === Tipo.agua) clima = 1.5;
    }

    let danio = danioBase;

    danio = Math.ceil(danio * clima - 0.5);
    danio = Math.floor((danio * porcentaje) / 100);
    danio = Math.ceil(danio * stab - 0.5);
    danio = Math.floor(danio * efectividad);

    if (quemado && movimiento.categoria === CategoriaMovimiento.fisico) {
      danio = Math.floor(danio * 0.5);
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
        85,
        configuracionAtacante.quemado,
      ),
      maximo: this.calcularDanioFinal(
        situacion,
        danioBase,
        100,
        configuracionAtacante.quemado,
      ),
    };
  }
}
