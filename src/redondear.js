const Big = require('big.js');

function redondear(numero, decimales) {
  return Number(new Big(numero).toFixed(decimales, Big.roundHalfUp));
}

module.exports = { redondear };
