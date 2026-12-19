const Big = require('big.js');

function formatear(numero, decimales) {
  return new Big(numero).toFixed(decimales, Big.roundHalfUp);
}

module.exports = { formatear };
