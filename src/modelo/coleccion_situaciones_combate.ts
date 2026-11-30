
import { SituacionCombate } from './situacion_de_combate.ts';
import { Movimiento, CategoriaMovimiento } from './movimiento.ts';

function calcularDanioBase(potencia: number, ataque: number, defensa: number): number {
    return Math.floor(Math.floor(22 * potencia * ataque / defensa) / 50) + 2;
}

export class ColeccionSituacionesCombate {
    coleccionDeSituaciones: Map<string, SituacionCombate>;

    constructor() {
        this.coleccionDeSituaciones = new Map<string, SituacionCombate>();
    }

    agregarSituacion(id: string, situacion: SituacionCombate): void {
        this.coleccionDeSituaciones.set(id, situacion);
    }

    calcularDanioBase(id: string, movimiento: Movimiento): number {
        const situacion = this.coleccionDeSituaciones.get(id);
        if (!situacion) throw new Error('La situación de combate no existe');

        const atacante = situacion.pokemon_atacante;
        const defensor = situacion.pokemon_defensor;

        const esFisico = movimiento.categoria === CategoriaMovimiento.fisico;
        const ataque = esFisico ? atacante.ataque : atacante.ataque_especial;
        const defensa = esFisico ? defensor.defensa : defensor.defensa_especial;

        return calcularDanioBase(movimiento.potencia, ataque, defensa);
    }
}


