const { validarOperandos } = require('./validar');

function restar(a, b) {
  const [x, y] = validarOperandos(a, b);
  return x - y;
}

module.exports = { restar };
