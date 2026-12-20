import test from 'node:test';
import assert from 'node:assert';
import { calculadora, obtenerHistorial, limpiarHistorial, configurarLimiteHistorial, sumar, redondear } from './src/index.js';

function reset() {
  limpiarHistorial();
  configurarLimiteHistorial(100);
}

test('historial: cuatro campos exactos para las cinco operaciones', () => {
  reset();
  calculadora.sumar(2, 3);
  calculadora.restar(5, 3);
  calculadora.multiplicar(2, 3);
  calculadora.dividir(6, 2);
  calculadora.potencia(2, 3);
  const h = obtenerHistorial();
  assert.equal(h.length, 5);
  const campos = ['fecha', 'operacion', 'operandos', 'resultado'];
  h.forEach((e) => {
    assert.deepStrictEqual(Object.keys(e).sort(), campos);
  });
  assert.deepStrictEqual(h.map((e) => e.operacion), ['sumar', 'restar', 'multiplicar', 'dividir', 'potencia']);
  assert.deepStrictEqual(h.map((e) => e.resultado), [5, 2, 6, 3, 8]);
});

test('historial: operandos originales sin normalizar', () => {
  reset();
  calculadora.sumar('2', '3');
  const e = obtenerHistorial()[0];
  assert.deepStrictEqual(e.operandos, ['2', '3']);
  assert.equal(e.resultado, 5);
});

test('historial: límite por defecto 100 y descarte de las más antiguas', () => {
  reset();
  for (let i = 1; i <= 101; i++) {
    calculadora.sumar(i, 0);
  }
  const h = obtenerHistorial();
  assert.equal(h.length, 100);
  assert.equal(h[0].resultado, 2);
  assert.equal(h[99].resultado, 101);
});

test('historial: límite configurable', () => {
  reset();
  configurarLimiteHistorial(3);
  for (let i = 1; i <= 4; i++) {
    calculadora.sumar(i, 0);
  }
  const h = obtenerHistorial();
  assert.equal(h.length, 3);
  assert.deepStrictEqual(h.map((e) => e.resultado), [2, 3, 4]);
});

test('historial: reducir el límite recorta de inmediato', () => {
  reset();
  for (let i = 1; i <= 5; i++) {
    calculadora.sumar(i, 0);
  }
  configurarLimiteHistorial(2);
  const h = obtenerHistorial();
  assert.equal(h.length, 2);
  assert.deepStrictEqual(h.map((e) => e.resultado), [4, 5]);
});

test('historial: ampliar el límite no recupera entradas', () => {
  reset();
  for (let i = 1; i <= 5; i++) {
    calculadora.sumar(i, 0);
  }
  configurarLimiteHistorial(2);
  configurarLimiteHistorial(5);
  assert.equal(obtenerHistorial().length, 2);
});

test('historial: validación de valores inválidos', () => {
  reset();
  configurarLimiteHistorial(7);
  const invalidos = [0, -1, 1.5, NaN, Infinity, '10', null, undefined];
  for (const v of invalidos) {
    assert.throws(() => configurarLimiteHistorial(v), RangeError);
    assert.throws(() => configurarLimiteHistorial(v), /El límite debe ser un entero positivo/);
  }
  // límite previo sigue vigente
  for (let i = 0; i < 8; i++) {
    calculadora.sumar(i, 0);
  }
  assert.equal(obtenerHistorial().length, 7);
});

test('historial: limpiar conserva el límite', () => {
  reset();
  configurarLimiteHistorial(3);
  for (let i = 0; i < 5; i++) {
    calculadora.sumar(i, 0);
  }
  assert.equal(obtenerHistorial().length, 3);
  limpiarHistorial();
  assert.equal(obtenerHistorial().length, 0);
  for (let i = 0; i < 5; i++) {
    calculadora.sumar(i, 0);
  }
  assert.equal(obtenerHistorial().length, 3);
});

test('historial: copia defensiva', () => {
  reset();
  calculadora.sumar(1, 2);
  const h1 = obtenerHistorial();
  h1.push({ extra: true });
  h1[0].operacion = 'X';
  h1[0].operandos.push(999);
  const h2 = obtenerHistorial();
  assert.equal(h2.length, 1);
  assert.equal(h2[0].operacion, 'sumar');
  assert.deepStrictEqual(h2[0].operandos, [1, 2]);
});

test('historial: operación con error no registra', () => {
  reset();
  assert.throws(() => calculadora.dividir(1, 0), /No se puede dividir por cero/);
  assert.equal(obtenerHistorial().length, 0);
  calculadora.sumar(1, 2);
  assert.equal(obtenerHistorial().length, 1);
  assert.equal(obtenerHistorial()[0].operacion, 'sumar');
});

test('historial: fecha válida en rango', () => {
  reset();
  const before = Date.now();
  calculadora.sumar(1, 2);
  const after = Date.now();
  const fecha = obtenerHistorial()[0].fecha;
  const parsed = Date.parse(fecha);
  assert.ok(!Number.isNaN(parsed));
  assert.ok(parsed >= before && parsed <= after);
});

test('historial: exports nombrados no registran', () => {
  reset();
  sumar(1, 2);
  redondear(1.005, 2);
  assert.equal(obtenerHistorial().length, 0);
  calculadora.sumar(1, 2);
  assert.equal(obtenerHistorial().length, 1);
});

test('historial: orden cronológico', () => {
  reset();
  calculadora.sumar(1, 2);
  calculadora.restar(5, 3);
  calculadora.multiplicar(2, 3);
  assert.deepStrictEqual(obtenerHistorial().map((e) => e.resultado), [3, 2, 6]);
});
