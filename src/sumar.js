import { validarOperandos } from './validar.js';

function sumar(a, b) {
  const [x, y] = validarOperandos(a, b);
  return x + y;
}

export { sumar };
