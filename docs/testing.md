# Elección de herramientas de testing

## Entorno de pruebas

Las mediciones se realizan en Windows con Hyperfine.

## Criterios de búsqueda

- Compatibilidad con npm como gestor de dependencias y tareas.
- Instalación mediante npm ci, sin comandos adicionales.

## Biblioteca de aserciones

### Criterios de búsqueda

- Permitir comprobar valores, igualdad profunda (para poder realizar
  el desempate) y excepciones.

### Herramientas consideradas

- node:assert/strict.
- Chai.
- expect (bun).

### Criterios de comparación

- Tiempo medio de ejecución.
- Rendimiento de un millón de aserciones de igualdad
  profunda en caso de una diferencia inferior al 5 %.

Se realizan 50 ejecuciones y 5 de calentamiento.

- node:assert/strict: 230,9 ms.
- Chai: 231,6 ms.

![Comparación](medidas_tests/node_assert_vs_chai.png)

Desempate:

Se realizan un millón de aserciones de igualdad profunda,
con 10 ejecuciones y 3 de calentamiento.

- node:assert/strict: 242,0 ms.
- Chai: 5362,7 ms.

![Desempate](medidas_tests/rendimiento_node_assert_vs_rendimiento_chai.png)

Comparación utilizando Bun:

- assert: 88,0 ms.
- expect: 62,9 ms.

![Comparación](medidas_tests/node_assert_vs_bun_expect.png)

Se selecciona expect por su menor tiempo de ejecución
utilizando Bun (62,9 ms frente a 88,0 ms).

## Test runner

### Criterios de búsqueda

- Permitir la ejecución de tests del proyecto TypeScript.

### Herramientas consideradas

- Node.js.
- Vitest.
- Bun.

### Criterios de comparación

- Tiempo medio de ejecución de los mismos tests.

Se realizan 50 ejecuciones y 5 de calentamiento.

- node:test: 233,2 ms.
- Vitest: 610,0 ms.

![Comparación](medidas_tests/node_test_vs_vitest.png)

Comparación ejecutando 32 tests:

- Node: 535,8 ms.
- Bun: 98,6 ms.

![Comparación](medidas_tests/node_test_vs_bun_test.png)

Se selecciona Bun por su menor tiempo de ejecución.

## Framework

### Criterios de búsqueda

- Permitir definir y agrupar casos de prueba.

### Herramientas consideradas

- node:test.
- Mocha.
- Vitest.
- bun:test.

### Criterios de comparación

- Tiempo medio de ejecución.
- Número de líneas de código no vacías en caso
  de una diferencia inferior al 5 % (No se da nunca el caso).

Se realizan 50 ejecuciones y 5 de calentamiento sobre
cuatro casos de la HU001.

- node:test: 227,4 ms.
- Mocha: 330,4 ms.
- Vitest: 600,9 ms.

![Comparación](medidas_tests/comparativa_frameworks_node_vs_vitest_vs_mocha.png)

Comparación entre node:test y bun:test:

- node:test: 412,7 ms.
- bun:test: 63,3 ms.

![Comparación](medidas_tests/framework_node_vs_bun.png)

Se selecciona bun:test por su menor tiempo de ejecución.

## Referencias

[Pruebas realizadas](https://github.com/MarceloDP023/PokeDamage/tree/e1022f87/benchmarks)
