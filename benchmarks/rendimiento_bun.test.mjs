import { test, expect } from "bun:test";

test("Rendimiento de expect", () => {
  const resultado = { minimo: 114, maximo: 134 };
  const esperado = { minimo: 114, maximo: 134 };

  for (let i = 0; i < 1_000_000; i++) {
    expect(resultado).toStrictEqual(esperado);
  }
});
