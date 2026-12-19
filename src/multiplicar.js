import { validarOperandos } from './validar.js';

function multiplicar(a, b) {
  const [x, y] = validarOperandos(a, b);
  return x * y;
}

export { multiplicar };
