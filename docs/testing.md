# Elección de herramientas de testing

## Biblioteca de aserciones

Se buscan bibliotecas compatibles con TypeScript que permitan
comprobar valores, estructuras de datos y excepciones.

Se comparan `node:assert/strict`, Chai y `expect` de Bun.
Se seleccionará la biblioteca con menor tiempo medio tras
50 ejecuciones y 5 de calentamiento.

Si la diferencia entre las medias es inferior al 5 %, se comparará
el tiempo necesario para realizar un millón de aserciones de igualdad
profunda, mediante 10 ejecuciones y 3 de calentamiento.

### Comparación de node:assert/strict y Chai

Se utiliza `node:test` como ejecutor.

![Comparación de aserciones](medidas_tests/node_assert_vs_chai.png)

Node obtiene una media de 230.9 ms frente a los 231.6 ms de Chai.
Al ser la diferencia del 0.3 %, se aplica el segundo criterio.

![Rendimiento de las aserciones](medidas_tests/rendimiento_node_assert_vs_rendimiento_chai.png)

`node:assert/strict` obtiene un tiempo medio de 242.0 ms frente
a los 5362.7 ms de Chai.

### Comparación de node:assert/strict y expect

Se utiliza Bun como runtime y ejecutor, manteniendo el mismo
caso de prueba.

![Comparación de aserciones](medidas_tests/node_assert_vs_bun_expect.png)

`expect` obtiene un tiempo medio de 62.9 ms frente a los 88.0 ms
de `node:assert/strict`, reduciendo el tiempo de ejecución un 28.5 %.

Adicionalmente, se compara el rendimiento de las combinaciones
Node.js con `assert` y Bun con `expect` mediante un millón de
aserciones de igualdad profunda.

![Rendimiento de aserciones](medidas_tests/rendimiento_node_assert_vs_rendimiento_bun_expect.png)

Node.js obtiene un tiempo medio de 450.4 ms frente a los 450.8 ms
de Bun, con una diferencia inferior al 0.1 %.

### Elección

Se selecciona `expect` por obtener el menor tiempo medio
en la comparación realizada bajo Bun.

## Test runner

Se buscan ejecutores compatibles con TypeScript que permitan
automatizar la ejecución de los tests del proyecto.

Se comparan `node:test`, Vitest y el ejecutor de Bun.
Se seleccionará el que obtenga el menor tiempo medio tras
50 ejecuciones y 5 de calentamiento.

### Comparación de node:test y Vitest

Se mantiene `node:assert/strict` como biblioteca de aserciones.

![Comparación de ejecutores](medidas_tests/node_test_vs_vitest.png)

`node:test` obtiene un tiempo medio de 233.2 ms frente a los
610.0 ms de Vitest.

### Comparación de Node.js y Bun

Se ejecutan los mismos 32 tests mediante Node.js y Bun,
sin modificar su código.

![Comparación de ejecutores](medidas_tests/node_test_vs_bun_test.png)

Bun obtiene un tiempo medio de 98.6 ms frente a los 535.8 ms
de Node.js, reduciendo el tiempo de ejecución un 81.6 %.

### Elección

Se selecciona el ejecutor de Bun por obtener un menor tiempo
medio de ejecución frente a Node.js, que obtuvo mejores resultados
que Vitest en la comparación anterior.

## Framework de testing

Se buscan frameworks compatibles con TypeScript que permitan
agrupar y parametrizar pruebas y utilizar hooks de preparación.

Se comparan `node:test`, Vitest, Mocha y `bun:test` mediante
una suite de cuatro casos de la HU001, utilizando
`node:assert/strict` como biblioteca de aserciones.

Se seleccionará el framework con menor tiempo medio tras
50 ejecuciones y 5 de calentamiento.

Si la diferencia entre las dos mejores alternativas es inferior
al 5 %, se seleccionará la que requiera menos líneas de código
no vacías.

### Comparación de node:test, Vitest y Mocha

![Comparación de frameworks](medidas_tests/comparativa_frameworks_node_vs_vitest_vs_mocha.png)

`node:test` obtiene un tiempo medio de 227.4 ms, frente a los
330.4 ms de Mocha y los 600.9 ms de Vitest.

### Comparación de node:test y bun:test

![Comparación de frameworks](medidas_tests/framework_node_vs_bun.png)

`bun:test` obtiene un tiempo medio de 63.3 ms frente a los
412.7 ms de `node:test`, reduciendo el tiempo de ejecución un 84.7 %.

La medición incluye el coste del runtime y del ejecutor asociado
a cada framework.

### Elección

Se selecciona `bun:test` por obtener un menor tiempo medio
de ejecución frente a `node:test`, que obtuvo mejores resultados
que Vitest y Mocha en la comparación anterior.

## Referencias

[Pruebas realizadas para las comparaciones](https://github.com/MarceloDP023/PokeDamage/tree/8261c30/benchmarks)
