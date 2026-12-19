import { validarOperandos } from './validar.js';

function restar(a, b) {
  const [x, y] = validarOperandos(a, b);
  return x - y;
}

export { restar };
