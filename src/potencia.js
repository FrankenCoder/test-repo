const { validarOperandos } = require('./validar');

function potencia(a, b) {
  const [x, y] = validarOperandos(a, b);
  return x ** y;
}

module.exports = { potencia };
