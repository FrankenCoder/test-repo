import Big from 'big.js';

function formatear(numero, decimales) {
  return new Big(numero).toFixed(decimales, Big.roundHalfUp);
}

export { formatear };
