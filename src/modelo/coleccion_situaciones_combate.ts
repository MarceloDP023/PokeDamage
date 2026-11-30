import { SituacionCombate } from './situacion_de_combate.ts';

export class ColeccionSituacionesCombate {
    coleccionDeSituaciones: Map<string, SituacionCombate>;

    constructor() {
        this.coleccionDeSituaciones = new Map<string, SituacionCombate>();
    }
}
