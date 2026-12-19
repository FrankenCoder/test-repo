const test = require('node:test');
const assert = require('node:assert');
const { redondear, formatear } = require('./src/index.js');

test('redondear(1.005, 2) === 1.01 (HALF_UP, evita error de float)', () => {
  assert.strictEqual(redondear(1.005, 2), 1.01);
});

test('redondear(0.1 + 0.2, 2) === 0.3', () => {
  assert.strictEqual(redondear(0.1 + 0.2, 2), 0.3);
});

test('formatear devuelve string con decimales fijos', () => {
  assert.strictEqual(formatear(1, 2), '1.00');
  assert.strictEqual(formatear(1.005, 2), '1.01');
});

test('formatear redondea HALF_UP en casos adicionales', () => {
  assert.strictEqual(formatear(2.345, 2), '2.35');
  assert.strictEqual(formatear(2.344, 2), '2.34');
});
