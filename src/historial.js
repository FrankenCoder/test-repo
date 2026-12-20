let historial = [];
let limite = 100;

function registrarOperacion({ operacion, operandos, resultado, fecha }) {
  if (historial.length >= limite) {
    historial.shift();
  }
  historial.push({
    operacion,
    operandos: Array.isArray(operandos) ? [...operandos] : operandos,
    resultado,
    fecha,
  });
}

function obtenerHistorial() {
  return historial.map((entrada) => ({
    operacion: entrada.operacion,
    operandos: Array.isArray(entrada.operandos) ? [...entrada.operandos] : entrada.operandos,
    resultado: entrada.resultado,
    fecha: entrada.fecha,
  }));
}

function limpiarHistorial() {
  historial = [];
}

function configurarLimiteHistorial(nuevoLimite) {
  if (!Number.isInteger(nuevoLimite) || nuevoLimite <= 0) {
    throw new RangeError('El límite debe ser un entero positivo');
  }
  while (historial.length > nuevoLimite) {
    historial.shift();
  }
  limite = nuevoLimite;
}

export { registrarOperacion, obtenerHistorial, limpiarHistorial, configurarLimiteHistorial };
