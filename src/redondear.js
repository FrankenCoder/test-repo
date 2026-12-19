import Big from 'big.js';

function redondear(numero, decimales) {
  return Number(new Big(numero).toFixed(decimales, Big.roundHalfUp));
}

export { redondear };
