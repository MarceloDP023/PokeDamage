# Elección de herramientas de testing

## Biblioteca de aserciones

Se buscan bibliotecas compatibles con TypeScript y Node.js que permitan
comprobar valores, estructuras de datos y excepciones.

Se comparan `node:assert/strict` y Chai utilizando `node:test` como
ejecutor. Se seleccionará la biblioteca con menor tiempo medio tras
50 ejecuciones y 5 ejecuciones de calentamiento.

Si la diferencia entre las medias es inferior al 5 %, se comparará
el tiempo necesario para realizar un millón de aserciones de igualdad
profunda, mediante 10 ejecuciones y 3 de calentamiento.

![Comparación de aserciones](medidas_tests/node_assert_vs_chai.png)

Node obtiene una media de 230,9 ms frente a los 231,6 ms de Chai.
Al ser la diferencia del 0,3 %, se aplica el segundo criterio.

![Rendimiento de las aserciones](medidas_tests/rendimiento_node_assert_vs_rendimiento_chai.png)

Se selecciona `node:assert/strict`, que obtiene un tiempo medio de
242,0 ms frente a los 5362,7 ms de Chai.

## Test runner

Se buscan ejecutores compatibles con TypeScript y Node.js que permitan
automatizar las pruebas mediante npm.

Se comparan `node:test` y Vitest, manteniendo `node:assert/strict`
como biblioteca de aserciones. Se seleccionará el que obtenga el
menor tiempo medio tras 50 ejecuciones y 5 de calentamiento.

![Comparación de ejecutores](medidas_tests/node_test_vs_vitest.png)

Se selecciona `node:test` al obtener un tiempo medio de 233,2 ms
frente a los 610,0 ms de Vitest.

## Framework de testing

Se buscan frameworks compatibles con TypeScript y Node.js que permitan
agrupar y parametrizar pruebas y utilizar hooks de preparación.

Se comparan `node:test`, Vitest y Mocha mediante una suite de cuatro
casos de la HU001, utilizando la misma biblioteca de aserciones.

Se seleccionará el framework con menor tiempo medio tras 50
ejecuciones y 5 de calentamiento. Si la diferencia entre las dos
mejores alternativas es inferior al 5 %, se seleccionará la que
requiera menos líneas de código no vacías.

![Comparación de frameworks](medidas_tests/comparativa_frameworks_node_vs_vitest_vs_mocha.png)

Se selecciona `node:test` al obtener un tiempo medio de 227,4 ms,
frente a los 330,4 ms de Mocha y los 600,9 ms de Vitest.

La medición incluye el coste del ejecutor asociado a cada framework.

## Reproducción de las mediciones

Las mediciones se realizan mediante
[Hyperfine](https://github.com/sharkdp/hyperfine)
en Windows con Node.js v24.21.0.

Las versiones de las herramientas utilizadas son:

- Chai 6.3.0.
- Vitest 5.1.2.
- Mocha 12.0.3.
- `node:assert/strict` y `node:test`, incluidos en Node.js.

Los archivos utilizados se encuentran en `benchmarks/`, junto con
su propio `package.json` y `package-lock.json`, para mantener las
dependencias de las comparaciones separadas del proyecto principal.

Para reproducir las mediciones se deben instalar las dependencias
desde la raíz del proyecto:

```bash
npm ci
npm ci --prefix benchmarks
```

Los siguientes comandos se ejecutan desde la raíz del proyecto.

### Biblioteca de aserciones

```bash
hyperfine --warmup 5 --runs 50 -N \
  --command-name "node:assert/strict" \
  "node --disable-warning=ExperimentalWarning --experimental-transform-types --test benchmarks/assert.mjs" \
  --command-name "Chai" \
  "node --disable-warning=ExperimentalWarning --experimental-transform-types --test benchmarks/chai.mjs"
```

### Desempate de aserciones

```bash
hyperfine --warmup 3 --runs 10 -N \
  --command-name "node:assert/strict" \
  "node benchmarks/rendimiento_assert.mjs" \
  --command-name "Chai" \
  "node benchmarks/rendimiento_chai.mjs"
```

### Test runner

```bash
hyperfine --warmup 5 --runs 50 -N \
  --command-name "node:test" \
  "node --disable-warning=ExperimentalWarning --experimental-transform-types --test benchmarks/assert.mjs" \
  --command-name "Vitest" \
  "node benchmarks/node_modules/vitest/vitest.mjs run benchmarks/vitest.test.mjs"
```

### Framework de testing

```bash
hyperfine --warmup 5 --runs 50 -N \
  --command-name "node:test" \
  "node --disable-warning=ExperimentalWarning --experimental-transform-types --test benchmarks/framework_node.test.mjs" \
  --command-name "Vitest" \
  "node benchmarks/node_modules/vitest/vitest.mjs run benchmarks/framework_vitest.test.mjs" \
  --command-name "Mocha" \
  "node --disable-warning=ExperimentalWarning --experimental-transform-types benchmarks/node_modules/mocha/bin/mocha.js benchmarks/framework_mocha.test.mjs"
```

En caso de necesitar el criterio de desempate:

```bash
for archivo in benchmarks/framework*.mjs; do
    echo "$archivo"
    grep -c '[^[:space:]]' "$archivo"
done
```

## Comparación con Bun

Tras seleccionar `node:assert/strict` y `node:test` como herramientas
de testing, se incorpora Bun 1.4.5 a la comparación, manteniendo
los criterios de selección establecidos anteriormente.

Las mediciones se realizan en Windows con Node.js 24.21.0.

### Biblioteca de aserciones

Se compara `node:assert/strict` con `expect` de Bun utilizando
el mismo caso de prueba, runtime y ejecutor.

```bash
hyperfine --warmup 5 --runs 50 -N \
  --command-name "node:assert/strict" \
  "bun test benchmarks/assert.test.mjs" \
  --command-name "Bun expect" \
  "bun test benchmarks/expect.test.mjs"
```

![Comparación de aserciones](medidas_tests/node_assert_vs_bun_expect.png)

`expect` obtiene un tiempo medio de 62.9 ms frente a los 88.0 ms
de `node:assert/strict`, reduciendo el tiempo de ejecución un 28.5 %.

Adicionalmente, se compara el rendimiento de ambas combinaciones
de herramientas realizando un millón de aserciones.

```bash
hyperfine --warmup 3 --runs 10 -N \
  --command-name "Node.js + assert" \
  "node benchmarks/rendimiento_assert.mjs" \
  --command-name "Bun + expect" \
  "bun test benchmarks/rendimiento_bun.test.mjs"
```

![Rendimiento de aserciones](medidas_tests/rendimiento_node_assert_vs_rendimiento_bun_expect.png)

Node.js obtiene un tiempo medio de 450.4 ms frente a los 450.8 ms
de Bun. La diferencia es inferior al 0.1 %.

Se selecciona `expect` por obtener el menor tiempo medio
en la ejecución del caso de prueba.

### Test runner

Se compara la ejecución de los 32 tests existentes mediante
Node.js y Bun, sin modificar su código.

```bash
hyperfine --warmup 5 --runs 50 -N \
  --command-name "Node.js" \
  "node --disable-warning=ExperimentalWarning --experimental-transform-types --test test/*.test.mjs" \
  --command-name "Bun" \
  "bun test ./test/"
```

![Comparación de ejecutores](medidas_tests/node_test_vs_bun_test.png)

Bun obtiene un tiempo medio de 98.6 ms frente a los 535.8 ms
de Node.js, reduciendo el tiempo de ejecución un 81.6 %.

![Ejecución de los tests con Bun](medidas_tests/tests_bun.png)

Bun ejecuta correctamente los 32 tests existentes.

### Framework de testing

Se compara `node:test` con `bun:test` mediante los cuatro casos
de la HU001 utilizados anteriormente, manteniendo
`node:assert/strict` como biblioteca de aserciones.

```bash
hyperfine --warmup 5 --runs 50 -N \
  --command-name "node:test" \
  "node --disable-warning=ExperimentalWarning --experimental-transform-types --test benchmarks/framework_node.test.mjs" \
  --command-name "bun:test" \
  "bun test benchmarks/framework_bun.test.mjs"
```

![Comparación de frameworks](medidas_tests/framework_node_vs_bun.png)

`bun:test` obtiene un tiempo medio de 63.3 ms frente a los
412.7 ms de `node:test`, reduciendo el tiempo de ejecución un 84.7 %.

La medición incluye el coste del runtime y del ejecutor asociado
a cada framework.

### Nueva elección

Se selecciona Bun como ejecutor de tests, `bun:test` como
framework de testing y `expect` como biblioteca de aserciones,
al obtener menores tiempos medios en las respectivas comparaciones.
