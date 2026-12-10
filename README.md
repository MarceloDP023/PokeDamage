# Comparación de herramientas de automatización

Se buscan herramientas compatibles con TypeScript que permitan gestionar
las dependencias y automatizar las tareas del proyecto.

Se comparan `npm`, `pnpm`, `yarn` y `bun` mediante tres criterios:

- Tiempo de instalación limpia.
- Tiempo de instalación con caché.
- Tiempo medio de ejecución de la tarea `check`.

## Entorno de pruebas

Las comparaciones entre npm, pnpm y Yarn se realizan en Docker
con Node.js 22.23.5.

La comparación entre npm y Bun se realiza en Windows con las
siguientes versiones:

- Node.js 24.21.0.
- npm 11.19.0.
- Bun 1.4.5.

Se utiliza `time` para medir las instalaciones y
[Hyperfine](https://github.com/sharkdp/hyperfine)
para medir la ejecución de `check`.

## npm

- Instalación limpia: 1.219 s.
- Instalación con caché: 0.863 s.
- Tiempo medio de `check`: 0.663 s.

Capturas:

![Instalaciones de npm](docs/medidas_instalaciones/instalacion_npm.png)
![Medición de check](docs/medidas_instalaciones/tarea_check_npm.png)

## pnpm

- Instalación limpia: 1.379 s.
- Instalación con caché: 1.311 s.
- Tiempo medio de `check`: 1.043 s.

Capturas:

![Instalaciones de pnpm](docs/medidas_instalaciones/instalacion_pnpm.png)
![Medición de check](docs/medidas_instalaciones/tarea_check_pnpm.png)

## Yarn

- Instalación limpia: 5.553 s.
- Instalación con caché: 0.596 s.
- Tiempo medio de `check`: 0.902 s.

Capturas:

![Instalaciones de Yarn](docs/medidas_instalaciones/instalacion_yarn.png)
![Medición de check](docs/medidas_instalaciones/tarea_check_yarn.png)

## Bun

Se compara Bun con npm, que obtiene los mejores resultados
en dos de los tres criterios evaluados anteriormente.

### Instalación de dependencias

Se elimina el directorio `node_modules` antes de cada instalación,
conservando los respectivos lockfiles y la caché de dependencias.

![Comparación de instalaciones](docs/medidas_instalaciones/instalacion_npm_vs_bun.png)

- npm: 6.592 s.
- Bun: 1.225 s.

Bun reduce el tiempo de instalación un 81.4 % en la medición
realizada.

La comparación consta de una medición por herramienta.
npm ejecuta adicionalmente una auditoría de dependencias.

### Ejecución de la tarea check

Se realizan 50 ejecuciones y 5 de calentamiento.

![Comparación de check](docs/medidas_instalaciones/tarea_check_npm_vs_bun.png)

- npm: 1.205 ± 0.105 s.
- Bun: 0.294 ± 0.008 s.

Bun reduce el tiempo medio de ejecución un 75.6 %.

Ambas herramientas ejecutan el mismo compilador de TypeScript
mediante `tsc --noEmit`.

## Elección

Entre npm, pnpm y Yarn, npm obtiene el menor tiempo de instalación
limpia y el menor tiempo medio de ejecución de `check`.

En la comparación entre npm y Bun, Bun obtiene menores tiempos
de instalación y de ejecución de `check`.

Se selecciona Bun como gestor de dependencias y tareas,
principalmente por la reducción del tiempo medio de ejecución
de `check`, respaldada por 50 mediciones.

Los resultados de instalación constituyen evidencia adicional,
aunque no se han evaluado los cuatro gestores bajo un mismo
entorno ni se han repetido las instalaciones de Bun.

Se mantiene TypeScript para la comprobación estática de tipos.

## Reproducción de las mediciones con Bun

Los comandos se ejecutan desde la raíz del proyecto.

### Instalación de dependencias

```bash
rm -rf node_modules
time npm ci

rm -rf node_modules
time bun install --frozen-lockfile
```

### Ejecución de check

```bash
hyperfine --warmup 5 --runs 50 -N \
  --command-name "Node.js + tsc" \
  "npm.cmd run check" \
  --command-name "Bun + tsc" \
  "bun --bun run check"
```

Para reproducir la comparación se requiere la configuración
anterior a la migración definitiva, con ambos lockfiles
y la tarea `check` definida como `tsc --noEmit`.
