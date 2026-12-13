# Comparación de herramientas de automatización

Se comparan npm, pnpm, Yarn y Bun mediante el tiempo de instalación
limpia, instalación con caché y ejecución de la tarea check.

## npm, pnpm y Yarn

Las mediciones se realizan en Docker con Node.js 22.23.5,
utilizando time para las instalaciones y Hyperfine para check.

### npm

- Instalación limpia: 1.219 s.
- Instalación con caché: 0.863 s.
- Check: 0.663 s.

![Instalaciones](medidas_instalaciones/instalacion_npm.png)
![Check](medidas_instalaciones/tarea_check_npm.png)

### pnpm

- Instalación limpia: 1.379 s.
- Instalación con caché: 1.311 s.
- Check: 1.043 s.

![Instalaciones](medidas_instalaciones/instalacion_pnpm.png)
![Check](medidas_instalaciones/tarea_check_pnpm.png)

### Yarn

- Instalación limpia: 5.553 s.
- Instalación con caché: 0.596 s.
- Check: 0.902 s.

![Instalaciones](medidas_instalaciones/instalacion_yarn.png)
![Check](medidas_instalaciones/tarea_check_yarn.png)

## npm y Bun

Se compara npm con Bun posteriormente en Windows, utilizando
Node.js 24.21.0, npm 11.19.0 y Bun 1.4.5.

Al tratarse de entornos distintos, los tiempos no se comparan
directamente con los obtenidos en Docker.

- Instalación npm: 6.592 s.
- Instalación Bun: 1.225 s.

![Instalaciones](medidas_instalaciones/instalacion_npm_vs_bun.png)

Para check se realizan 50 ejecuciones y 5 de calentamiento.

- npm: 1.205 ± 0.105 s.
- Bun: 0.294 ± 0.008 s.

![Check](medidas_instalaciones/tarea_check_npm_vs_bun.png)

## Elección

Entre npm, pnpm y Yarn, npm obtiene el menor tiempo de instalación
limpia y el menor tiempo medio de ejecución de `check`.

En la comparación entre npm y Bun, Bun obtiene menores tiempos
de instalación y de ejecución de `check`.

Se selecciona Bun como gestor de dependencias y tareas, por lo anterior.

Se mantiene TypeScript para la comprobación estática de tipos.
