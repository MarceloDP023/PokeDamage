# Elección de herramientas de testing

Las mediciones se realizan en Windows con Hyperfine,
Node.js 24.21.0 y Bun 1.4.5.

## Biblioteca de aserciones

Se comparan node:assert/strict, Chai y expect mediante 50
ejecuciones y 5 de calentamiento.

Si la diferencia es inferior al 5 %, se realizan un millón
de aserciones de igualdad profunda, con 10 ejecuciones
y 3 de calentamiento.

- node:assert/strict: 230.9 ms.
- Chai: 231.6 ms.

![Comparación](medidas_tests/node_assert_vs_chai.png)

Al ser la diferencia inferior al 5 %, se realiza el desempate.

- node:assert/strict: 242.0 ms.
- Chai: 5362.7 ms.

![Desempate](medidas_tests/rendimiento_node_assert_vs_rendimiento_chai.png)

Se compara assert con expect utilizando Bun como ejecutor.

- assert: 88.0 ms.
- expect: 62.9 ms.

![Comparación](medidas_tests/node_assert_vs_bun_expect.png)

Con un millón de aserciones, las combinaciones Node con assert
y Bun con expect obtienen 450.4 y 450.8 ms respectivamente.

![Rendimiento](medidas_tests/rendimiento_node_assert_vs_rendimiento_bun_expect.png)

## Test runner

Se compara el tiempo medio de ejecución tras 50 ejecuciones
y 5 de calentamiento.

- node:test: 233.2 ms.
- Vitest: 610.0 ms.

![Comparación](medidas_tests/node_test_vs_vitest.png)

Se comparan Node y Bun ejecutando los mismos 32 tests.

- Node: 535.8 ms.
- Bun: 98.6 ms.

![Comparación](medidas_tests/node_test_vs_bun_test.png)

## Framework

Se compara la ejecución de cuatro casos de la HU001 mediante
50 ejecuciones y 5 de calentamiento.

En caso de una diferencia inferior al 5 %, se considera
el número de líneas de código no vacías.

- node:test: 227.4 ms.
- Mocha: 330.4 ms.
- Vitest: 600.9 ms.

![Comparación](medidas_tests/comparativa_frameworks_node_vs_vitest_vs_mocha.png)

Se compara node:test con bun:test.

- node:test: 412.7 ms.
- bun:test: 63.3 ms.

![Comparación](medidas_tests/framework_node_vs_bun.png)

## Referencias

[Pruebas realizadas](https://github.com/MarceloDP023/PokeDamage/tree/8261c30/benchmarks)

## Elección

Se selecciona `expect` como biblioteca de aserciones, `bun:test`
como framework de testing y Bun como test runner, al obtener
los menores tiempos medios de ejecución en sus respectivas
comparaciones frente a Node.js.
