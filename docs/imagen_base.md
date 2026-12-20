# Elección de la imagen base

## Criterios de búsqueda

- Última versión LTS de Node.js.
- Compatibilidad con `npm ci` y `npm run test`.
- Dockerfile público.

Se consultan las imágenes de [Node.js](https://github.com/nodejs/docker-node)
y [Dockette](https://github.com/dockette/nodejs).

![Comprobación de la versión LTS](medidas_docker/versiones.png)

## Criterios de comparación

- Menor tiempo medio de ejecución del contenedor con los cuatro tests de la HU001.
- Menor tamaño de la imagen construida si la diferencia de tiempo respecto a la más rápida es inferior al 5 %.

Se utiliza el mismo [Dockerfile](https://github.com/MarceloDP023/PokeDamage/blob/7dd438dc015b129eedf668cab30f4b4f1477aeff/Dockerfile)
cambiando solo la imagen base. Se realizan 30 mediciones y 5 ejecuciones
de calentamiento por imagen con Hyperfine.

### Ejecución con los tests de la HU001

- `node:lts` — 1,368 s.
- `node:lts-slim` — 1,261 s.
- `node:lts-alpine` — 1,413 s.

![Comparación con Hyperfine](medidas_docker/ejecucion.png)

### Arranque sin tests

Con `docker run --rm <imagen> true`, la diferencia máxima entre las medias
es del 0,54 %. El arranque ya está incluido en la medición con los tests,
por lo que se usa solo como referencia.

![Tiempo de arranque sin tests](medidas_docker/arranque.png)

### Tamaño de la imagen

Se mide el tamaño de cada imagen construida con `docker image inspect`.

- `node:lts` — 565,57 MB.
- `node:lts-slim` — 205,92 MB.
- `node:lts-alpine` — 175,72 MB.

![Tamaño de las imágenes construidas](medidas_docker/tamano.png)

## Elección

Se selecciona `node:lts-slim` por su menor tiempo medio de ejecución.
En ambos casos la diferencia supera el 5 %, por lo que no se aplica el desempate.
