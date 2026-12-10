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

![Ejecución de los tests con Bun](medidas_tests/tests_bun.png)

Bun ejecuta correctamente los 32 tests existentes en el momento
de realizar la comparación.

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

## Reproducción de las mediciones

Las mediciones se realizan mediante
[Hyperfine](https://github.com/sharkdp/hyperfine)
en Windows.

Las versiones de las herramientas utilizadas son:

- Node.js 24.21.0.
- Bun 1.4.5.
- npm 11.19.0.
- Chai 6.3.0.
- Vitest 5.1.2.
- Mocha 12.0.3.

Los archivos utilizados se encuentran en `benchmarks/`, junto con
su propio `package.json` y `package-lock.json`, para mantener las
dependencias de las comparaciones separadas del proyecto principal.

Para instalar las dependencias:

```bash
bun install --frozen-lockfile
npm ci --prefix benchmarks
```

Los siguientes comandos se ejecutan desde la raíz del proyecto.

### Aserciones: node:assert/strict y Chai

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

### Aserciones: node:assert/strict y expect

```bash
hyperfine --warmup 5 --runs 50 -N \
  --command-name "node:assert/strict" \
  "bun test benchmarks/assert.test.mjs" \
  --command-name "Bun expect" \
  "bun test benchmarks/expect.test.mjs"
```

### Rendimiento de Node.js y Bun con un millón de aserciones

```bash
hyperfine --warmup 3 --runs 10 -N \
  --command-name "Node.js + assert" \
  "node benchmarks/rendimiento_assert.mjs" \
  --command-name "Bun + expect" \
  "bun test benchmarks/rendimiento_bun.test.mjs"
```

### Test runner: node:test y Vitest

```bash
hyperfine --warmup 5 --runs 50 -N \
  --command-name "node:test" \
  "node --disable-warning=ExperimentalWarning --experimental-transform-types --test benchmarks/assert.mjs" \
  --command-name "Vitest" \
  "node benchmarks/node_modules/vitest/vitest.mjs run benchmarks/vitest.test.mjs"
```

### Test runner: Node.js y Bun

Para reproducir esta comparación se utiliza el commit `7d8f645`,
anterior a la migración de los tests a `bun:test`.

```bash
hyperfine --warmup 5 --runs 50 -N \
  --command-name "Node.js" \
  "node --disable-warning=ExperimentalWarning --experimental-transform-types --test test/*.test.mjs" \
  --command-name "Bun" \
  "bun test ./test/"
```

### Framework: node:test, Vitest y Mocha

```bash
hyperfine --warmup 5 --runs 50 -N \
  --command-name "node:test" \
  "node --disable-warning=ExperimentalWarning --experimental-transform-types --test benchmarks/framework_node.test.mjs" \
  --command-name "Vitest" \
  "node benchmarks/node_modules/vitest/vitest.mjs run benchmarks/framework_vitest.test.mjs" \
  --command-name "Mocha" \
  "node --disable-warning=ExperimentalWarning --experimental-transform-types benchmarks/node_modules/mocha/bin/mocha.js benchmarks/framework_mocha.test.mjs"
```

### Framework: node:test y bun:test

```bash
hyperfine --warmup 5 --runs 50 -N \
  --command-name "node:test" \
  "node --disable-warning=ExperimentalWarning --experimental-transform-types --test benchmarks/framework_node.test.mjs" \
  --command-name "bun:test" \
  "bun test benchmarks/framework_bun.test.mjs"
```

En caso de necesitar el criterio de desempate:

```bash
for archivo in benchmarks/framework*.mjs; do
    echo "$archivo"
    grep -c '[^[:space:]]' "$archivo"
done
```
