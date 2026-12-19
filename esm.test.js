import test from 'node:test';
import assert from 'node:assert';
import * as api from './sum.js';

test('esm: sum.js expone las 7 funciones', () => {
  assert.deepStrictEqual(Object.keys(api).sort(), [
    'dividir',
    'formatear',
    'multiplicar',
    'potencia',
    'redondear',
    'restar',
    'sumar',
  ]);
});

test('esm: api.sumar(2, 3) === 5', () => {
  assert.equal(api.sumar(2, 3), 5);
});