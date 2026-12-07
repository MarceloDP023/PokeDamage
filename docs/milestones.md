# Milestones del proyecto

## Milestone 0 — Modelado del problema

Este milestone estará vinculado a la [HU001].

Se obtendrá un primer PMV interno mediante el modelado del problema descrito en
la HU001, aplicando DDD.

## Milestone 1 — Lógica del problema

Este milestone estará vinculado a la [HU001] y partirá del modelo
desarrollado en el milestone anterior.

El PMV permitirá calcular el rango de daño de un movimiento concreto
sobre un Pokémon defensor, conocidas las configuraciones de ambos.

Se priorizará el desarrollo de `ColeccionSituacionesCombate`,
encargada de aplicar la lógica de negocio, y de `Pokedex`,
responsable de proporcionar los datos necesarios.

Se tendrán en cuenta las estadísticas base, la naturaleza, los
puntos de entrenamiento, la categoría del movimiento, la efectividad
entre tipos, el STAB y la variación aleatoria del daño.

La reproducción completa de las condiciones externas de un combate
queda fuera del alcance de este PMV y se abordará posteriormente
como parte de la HU002.

### Criterios de aceptación

El PMV se considerará viable cuando:

- Se pueda registrar una situación de combate utilizando datos reales.
- Se obtenga el rango de daño esperado para movimientos con distintas
  efectividades.
- Se compruebe la influencia de la naturaleza y los SP sobre el daño.
- Se rechacen situaciones y configuraciones no válidas.
- Los tests puedan ejecutarse sin realizar peticiones a Internet.
- Se superen las pruebas de `test/hu01.test.mjs` y
  `test/dominio.test.mjs` mediante `npm run test`.
- Se supere la comprobación estática mediante `npm run check`.

## Milestone 2 — Primera versión para uso externo

Este milestone estará vinculado a la [HU004] y partirá del producto obtenido en
los milestones anteriores.

Se obtendrá una primera versión que pueda utilizarse fuera del entorno interno
de desarrollo, manteniendo el modelo y la lógica incorporados previamente.

El desarrollo de esta versión partirá del problema descrito en la HU004 y de los
issues derivados de su análisis, sin sustituir el trabajo realizado para la HU001.

Se considerará válido cuando el producto pueda utilizarse de forma reproducible
desde un entorno distinto al utilizado durante su desarrollo y exista
trazabilidad entre la HU004, los issues abordados y los cambios realizados.
