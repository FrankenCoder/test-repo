const test = require('node:test');
const assert = require('node:assert');
const { sumar } = require('./sum');

test('suma dos números', () => {
  assert.equal(sumar(2, 3), 5);
});