# Comparación de herramientas de automatización

Se comparan `npm`, `pnpm` y `yarn` mediante tres criterios medibles: tiempo de instalación limpia, instalación con caché y tiempo medio de ejecución de `check`.

## Entorno de pruebas

Las pruebas se realizan en Docker con Node.js 22.23.5. Se utiliza `time` para las instalaciones y `hyperfine` para `check` (10 mediciones).

## npm

- Instalación limpia: 1.219 s.
- Instalación con caché: 0.863 s.
- Tiempo medio de `check`: 0.663 s.

Capturas:

- [Instalaciones de npm](medidas_instalaciones/instalacion_npm.png)
- [Medición de check](medidas_instalaciones/tarea_check_npm.png)

## pnpm

- Instalación limpia: 1.379 s.
- Instalación con caché: 1.311 s.
- Tiempo medio de `check`: 1.043 s.

Capturas:

- [Instalaciones de pnpm](medidas_instalaciones/instalacion_pnpm.png)
- [Medición de check](medidas_instalaciones/tarea_check_pnpm.png)

## Yarn

- Instalación limpia: 5.553 s.
- Instalación con caché: 0.596 s.
- Tiempo medio de `check`: 0.902 s.

Capturas:

- [Instalaciones de Yarn](medidas_instalaciones/instalacion_yarn.png)
- [Medición de check](medidas_instalaciones/tarea_check_yarn.png)

## Elección

Se selecciona npm como gestor de dependencias y tareas, ya que presenta el menor tiempo de instalación limpia (1.219 s) y el menor tiempo medio de ejecución de `check` (0.663 s).

Aunque Yarn obtiene el menor tiempo de instalación con caché (0.596 s), npm consigue los mejores resultados en dos de los tres criterios evaluados.

## Comparación de npm con Bun

Tras seleccionar npm como gestor de dependencias y tareas, se incorpora
Bun a la comparación utilizando los mismos criterios de tiempo de
instalación y ejecución de la tarea `check`.

Las nuevas mediciones se realizan en Windows utilizando las siguientes
versiones:

- Node.js 24.21.0.
- npm 11.19.0.
- Bun 1.4.5.

### Instalación de dependencias

Se elimina el directorio `node_modules` antes de cada instalación,
conservando los respectivos lockfiles y la caché de dependencias.

```bash
rm -rf node_modules
time npm ci

rm -rf node_modules
time bun install --frozen-lockfile
```

![Comparación de instalaciones](medidas_instalaciones/instalacion_npm_vs_bun.png)

npm obtiene un tiempo de 6.592 s frente a los 1.225 s de Bun,
lo que supone una reducción del 81.4 % en la medición realizada.

### Ejecución de la tarea check

Se compara el tiempo medio de ejecución de `check` mediante
50 ejecuciones y 5 de calentamiento.

```bash
hyperfine --warmup 5 --runs 50 -N \
  --command-name "Node.js + tsc" \
  "npm.cmd run check" \
  --command-name "Bun + tsc" \
  "bun --bun run check"
```

![Comparación de check](medidas_instalaciones/tarea_check_npm_vs_bun.png)

npm obtiene un tiempo medio de 1.205 s frente a los 0.294 s
de Bun, lo que supone una reducción del 75.6 %.

Ambas herramientas ejecutan el mismo compilador de TypeScript
mediante `tsc --noEmit`.

### Nueva elección

Se selecciona Bun como gestor de dependencias y tareas al obtener
menores tiempos en las dos comparaciones realizadas.

Se mantiene TypeScript para la comprobación estática de tipos.
