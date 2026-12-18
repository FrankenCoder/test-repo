const { validarOperandos } = require('./validar');

function multiplicar(a, b) {
  const [x, y] = validarOperandos(a, b);
  return x * y;
}

module.exports = { multiplicar };
