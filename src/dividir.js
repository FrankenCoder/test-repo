const { validarOperandos } = require('./validar');

function dividir(a, b) {
  const [x, divisor] = validarOperandos(a, b);
  if (divisor === 0) {
    throw new Error('No se puede dividir por cero');
  }
  return x / divisor;
}

module.exports = { dividir };
