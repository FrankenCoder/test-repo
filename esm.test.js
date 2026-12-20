import test from 'node:test';
import assert from 'node:assert';
import * as api from './sum.js';

test('esm: sum.js expone los 11 exports', () => {
  assert.deepStrictEqual(Object.keys(api).sort(), [
    'calculadora',
    'configurarLimiteHistorial',
    'dividir',
    'formatear',
    'limpiarHistorial',
    'multiplicar',
    'obtenerHistorial',
    'potencia',
    'redondear',
    'restar',
    'sumar',
  ]);
});

test('esm: registrarOperacion no está exportado', () => {
  assert.equal(Object.prototype.hasOwnProperty.call(api, 'registrarOperacion'), false);
});

test('esm: api.sumar(2, 3) === 5', () => {
  assert.equal(api.sumar(2, 3), 5);
});

test('esm: api.calculadora.sumar(2, 3) === 5', () => {
  assert.equal(api.calculadora.sumar(2, 3), 5);
});
