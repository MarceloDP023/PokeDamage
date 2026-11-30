
import { SituacionCombate } from './situacion_de_combate.ts';
import { Movimiento, CategoriaMovimiento } from './movimiento.ts';
import { Tipo, calcularEfectividad } from './tipos.ts';
import { Clima } from './clima.ts';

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

    calcularDanioFinal(id: string, movimiento: Movimiento, porcentaje = 100): number {
        const situacion = this.coleccionDeSituaciones.get(id);
        if (!situacion) throw new Error('La situación de combate no existe');

        const atacante = situacion.pokemon_atacante;
        const defensor = situacion.pokemon_defensor;

        const efectividad = calcularEfectividad(
            movimiento.tipoMov, defensor.tipo_1, defensor.tipo_2
        );
        if (efectividad === 0) return 0;

        const stab = movimiento.tipoMov === atacante.tipo_1 ||
                     movimiento.tipoMov === atacante.tipo_2 ? 1.5 : 1;

        let clima = 1;
        if (movimiento.tipoMov === Tipo.fuego) {
            clima = situacion.clima === Clima.soleado ? 1.5 : 0.5;
        } else if (movimiento.tipoMov === Tipo.agua) {
            clima = situacion.clima === Clima.lluvioso ? 1.5 : 0.5;
        }

        let danio = this.calcularDanioBase(id, movimiento);
        danio = Math.ceil(danio * clima - 0.5);
        danio = Math.floor(danio * porcentaje / 100);
        danio = Math.ceil(danio * stab - 0.5);
        danio = Math.floor(danio * efectividad);

        if (atacante.quemado && movimiento.categoria === CategoriaMovimiento.fisico) {
            danio = Math.floor(danio * 0.5);
        }

        return danio;
    }

    calcularRangoDanio(id: string, movimiento: Movimiento): { minimo: number; maximo: number } {
        return {
            minimo: this.calcularDanioFinal(id, movimiento, 85),
            maximo: this.calcularDanioFinal(id, movimiento, 100)
        };
    }
}




