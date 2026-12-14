const test = require('node:test');
const assert = require('node:assert');
const { sumar, multiplicar } = require('./sum');

test('suma dos números', () => {
  assert.equal(sumar(2, 3), 5);
});

test('suma números pasados como texto', () => {
  assert.equal(sumar('2', '3'), 5);
});

test('multiplica dos números', () => {
  assert.equal(multiplicar(2, 3), 6);
});