import test from 'node:test';
import assert from 'node:assert';
import { calculadora, sumar, multiplicar, restar, dividir, potencia, redondear, formatear } from './src/index.js';

test('calculadora agrupa las cinco operaciones', () => {
  assert.deepStrictEqual(Object.keys(calculadora).sort(), ['dividir', 'multiplicar', 'potencia', 'restar', 'sumar']);
  assert.equal(calculadora.sumar(2, 3), 5);
  assert.equal(calculadora.multiplicar(2, 3), 6);
  assert.equal(calculadora.restar(5, 3), 2);
  assert.equal(calculadora.dividir(6, 2), 3);
  assert.equal(calculadora.potencia(2, 3), 8);
});

test('calculadora convierte operandos pasados como texto', () => {
  assert.equal(calculadora.sumar('2', '3'), 5);
  assert.equal(calculadora.potencia('2', '3'), 8);
});

test('calculadora.dividir lanza al dividir por cero', () => {
  assert.throws(
    () => calculadora.dividir(6, 0),
    /No se puede dividir por cero/
  );
});

test('los exports nombrados siguen existiendo', () => {
  assert.equal(typeof sumar, 'function');
  assert.equal(typeof multiplicar, 'function');
  assert.equal(typeof restar, 'function');
  assert.equal(typeof dividir, 'function');
  assert.equal(typeof potencia, 'function');
  assert.equal(typeof redondear, 'function');
  assert.equal(typeof formatear, 'function');
  assert.equal(typeof calculadora, 'object');
});
