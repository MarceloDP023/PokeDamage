# Elección de herramientas de testing

## Biblioteca de aserciones

Se buscan bibliotecas compatibles con TypeScript y Node.js que permitan
comprobar valores, estructuras de datos y excepciones.

Se comparan `node:assert/strict` y Chai utilizando `node:test` como
ejecutor. El criterio de selección será el menor tiempo medio de
ejecución del mismo test tras cinco ejecuciones.

![Comparación de aserciones](img/comparacion_aserciones.png)

Se elige `node:assert/strict` al obtener un tiempo medio de 214,12 ms,
frente a los 222,08 ms de Chai.
