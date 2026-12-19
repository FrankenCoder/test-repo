import { validarOperandos } from './validar.js';

function potencia(a, b) {
  const [x, y] = validarOperandos(a, b);
  return x ** y;
}

export { potencia };
