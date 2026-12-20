import { sumar } from './sumar.js';
import { restar } from './restar.js';
import { multiplicar } from './multiplicar.js';
import { dividir } from './dividir.js';
import { potencia } from './potencia.js';
import { registrarOperacion } from './historial.js';

function envolver(nombre, operacion) {
  return function (...args) {
    const resultado = operacion(...args);
    registrarOperacion({
      operacion: nombre,
      operandos: [...args],
      resultado,
      fecha: new Date().toISOString(),
    });
    return resultado;
  };
}

const calculadora = {
  sumar: envolver('sumar', sumar),
  restar: envolver('restar', restar),
  multiplicar: envolver('multiplicar', multiplicar),
  dividir: envolver('dividir', dividir),
  potencia: envolver('potencia', potencia),
};

export { calculadora };
