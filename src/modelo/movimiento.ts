import { Pokemon } from "./pokemon.ts";
import { Tipo, calcularEfectividad } from "./tipos.ts";

export enum CategoriaMovimiento {
  fisico,
  especial,
}

const MULTIPLICADOR_NEUTRO = 1;
const MULTIPLICADOR_STAB = 1.5;
const EFECTIVIDAD_INMUNE = 0;

export class Movimiento {
  readonly id: number;
  readonly nombre: string;
  readonly tipoMov: Tipo;
  readonly potencia: number;
  readonly precision: number;
  readonly categoria: CategoriaMovimiento;

  constructor(
    id: number,
    nombre: string,
    tipoMov: Tipo,
    potencia: number,
    precision: number,
    categoria: CategoriaMovimiento,
  ) {
    this.id = id;
    this.nombre = nombre;
    this.tipoMov = tipoMov;
    this.potencia = potencia;
    this.precision = precision;
    this.categoria = categoria;
  }

  calcularSTAB(atacante: Pokemon): number {
    return this.tipoMov === atacante.tipo_1 || this.tipoMov === atacante.tipo_2
      ? MULTIPLICADOR_STAB
      : MULTIPLICADOR_NEUTRO;
  }

  calcularEfectividad(defensor: Pokemon): number {
    return calcularEfectividad(this.tipoMov, defensor.tipo_1, defensor.tipo_2);
  }
}
