export enum Naturaleza {
  fuerte,
  osada,
  miedosa,
  modesta,
  serena,
  hurana,
  docil,
  activa,
  afable,
  amable,
  audaz,
  placida,
  seria,
  mansa,
  grosera,
  firme,
  agitada,
  alegre,
  timida,
  cauta,
  picara,
  floja,
  ingenua,
  alocada,
  rara,
}

export enum Estadistica {
  ataque,
  defensa,
  velocidad,
  ataque_especial,
  defensa_especial,
}

// [Estadística que aumenta, estadística que disminuye]
const tablaNaturalezas: [Estadistica | null, Estadistica | null][] = [
  [null, null],
  [Estadistica.defensa, Estadistica.ataque],
  [Estadistica.velocidad, Estadistica.ataque],
  [Estadistica.ataque_especial, Estadistica.ataque],
  [Estadistica.defensa_especial, Estadistica.ataque],
  [Estadistica.ataque, Estadistica.defensa],
  [null, null],
  [Estadistica.velocidad, Estadistica.defensa],
  [Estadistica.ataque_especial, Estadistica.defensa],
  [Estadistica.defensa_especial, Estadistica.defensa],
  [Estadistica.ataque, Estadistica.velocidad],
  [Estadistica.defensa, Estadistica.velocidad],
  [null, null],
  [Estadistica.ataque_especial, Estadistica.velocidad],
  [Estadistica.defensa_especial, Estadistica.velocidad],
  [Estadistica.ataque, Estadistica.ataque_especial],
  [Estadistica.defensa, Estadistica.ataque_especial],
  [Estadistica.velocidad, Estadistica.ataque_especial],
  [null, null],
  [Estadistica.defensa_especial, Estadistica.ataque_especial],
  [Estadistica.ataque, Estadistica.defensa_especial],
  [Estadistica.defensa, Estadistica.defensa_especial],
  [Estadistica.velocidad, Estadistica.defensa_especial],
  [Estadistica.ataque_especial, Estadistica.defensa_especial],
  [null, null],
];

export function multiplicadorNaturaleza(
  naturaleza: Naturaleza,
  estadistica: Estadistica,
): number {
  const [aumenta, disminuye] = tablaNaturalezas[naturaleza];
  if (estadistica === aumenta) return 1.1;
  if (estadistica === disminuye) return 0.9;
  return 1;
}
