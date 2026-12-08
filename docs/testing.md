# Elección de herramientas de testing

## Biblioteca de aserciones

Se buscan bibliotecas compatibles con TypeScript y Node.js que permitan
comprobar valores, estructuras de datos y excepciones.

Se comparan `node:assert/strict` y Chai utilizando `node:test` como
ejecutor. El criterio de selección será el menor tiempo medio de
ejecución del mismo test tras cinco ejecuciones.

![Comparación de aserciones](medidas_tests/node_assert_vs_chai.png)

Se elige `node:assert/strict` al obtener un tiempo medio de 214,12 ms,
frente a los 222,08 ms de Chai.

## Test runner

Se buscan ejecutores de tests compatibles con TypeScript y Node.js
que permitan automatizar las pruebas mediante npm.

Se comparan `node:test` y Vitest, manteniendo `node:assert/strict`
como biblioteca de aserciones. Se seleccionará el que obtenga
el menor tiempo medio tras cinco ejecuciones del mismo test.

![Comparación de ejecutores](medidas_tests/node_test_vs_vitest.png)

Se elige `node:test` al obtener un tiempo medio de ejecución
de 218,09 ms, frente a los 625,13 ms de Vitest.

## Framework de testing

`node:test` proporciona las funciones `describe()` y `test()`
necesarias para organizar y definir las pruebas.

Dado que ha obtenido el menor tiempo medio de ejecución frente
a Vitest, se utiliza también como framework de testing.
