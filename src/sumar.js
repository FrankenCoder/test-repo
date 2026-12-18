const { validarOperandos } = require('./validar');

function sumar(a, b) {
  const [x, y] = validarOperandos(a, b);
  return x + y;
}

module.exports = { sumar };
