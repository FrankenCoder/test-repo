const test = require('node:test');
const assert = require('node:assert');
const { sumar, multiplicar, restar } = require('./sum');

test('suma dos números', () => {
  assert.equal(sumar(2, 3), 5);
});

test('suma números pasados como texto', () => {
  assert.equal(sumar('2', '3'), 5);
});

test('multiplica dos números', () => {
  assert.equal(multiplicar(2, 3), 6);
});

test('resta dos números', () => {
  assert.equal(restar(5, 3), 2);
});

test('resta números pasados como texto', () => {
  assert.equal(restar('5', '3'), 2);
});