# Elección de la imagen base

## Criterios de búsqueda

- Imágenes oficiales de Bun.
- Imágenes de Bun mantenidas por terceros.
- Imágenes de sistemas operativos sobre las que instalar Bun.

Se consultan los repositorios de [Bun](https://github.com/oven-sh/bun),
[TundraSoft](https://github.com/TundraSoft/bun) e
[ImBIOS](https://github.com/ImBIOS/bun-node).

## Criterios de aceptación

- Última versión estable de Bun.
- Dockerfile público.
- Ejecución de los tests sin privilegios y con los fuentes en modo de solo lectura.

![Comprobación de versiones](medidas_docker/versiones.png)

## Criterios de comparación

- Tiempo medio de ejecución del contenedor con los tests de la HU001.
- Tamaño de la imagen si la diferencia respecto a la más rápida es inferior al 5 %.

## Entorno de pruebas

Las mediciones se realizan en Docker con Bun 1.5.0 y Hyperfine
(30 mediciones y 5 calentamientos por imagen).

## oven/bun:slim

- Ejecución de los tests: 531,7 ± 16,8 ms.
- Arranque: 474,5 ± 22,7 ms.
- Tamaño: 115,77 MB.

## oven/bun:alpine

- Ejecución de los tests: 539,7 ± 36,0 ms.
- Arranque: 469,3 ± 20,1 ms.
- Tamaño: 82,02 MB.

## tundrasoft/bun:latest

- Ejecución de los tests: 541,5 ± 24,7 ms.
- Arranque: 466,2 ± 24,2 ms.
- Tamaño: 86,24 MB.

## debian:stable-slim

[Dockerfile utilizado](https://github.com/MarceloDP023/PokeDamage/blob/6b2b8155402f9671630742dd6fc9df125fc6e3ad/docs/medidas_docker/Dockerfile.debian)

- Ejecución de los tests: 546,5 ± 48,8 ms.
- Arranque: 460,6 ± 24,4 ms.
- Tamaño: 111,66 MB.

## alpine:latest

[Dockerfile utilizado](https://github.com/MarceloDP023/PokeDamage/blob/6b2b8155402f9671630742dd6fc9df125fc6e3ad/docs/medidas_docker/Dockerfile.alpine)

- Ejecución de los tests: 532,2 ± 28,9 ms.
- Arranque: 460,4 ± 21,1 ms.
- Tamaño: 78,98 MB.

## Mediciones

- [Ejecución de los tests](medidas_docker/ejecucion.png)
- [Tiempo de arranque](medidas_docker/arranque.png)
- [Tamaño de las imágenes](medidas_docker/tamano.png)

## Elección

Todas las imágenes presentan diferencias inferiores al 5 % en el
tiempo medio de ejecución. Se selecciona alpine:latest instalando
Bun por presentar el menor tamaño (78,98 MB).
