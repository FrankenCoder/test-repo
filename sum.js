function sumar(a, b) {
  return Number(a) + Number(b);
}

function multiplicar(a, b) {
  return a * b;
}

function restar(a, b) {
  return Number(a) - Number(b);
}

function dividir(a, b) {
  const divisor = Number(b);
  if (divisor === 0) {
    throw new Error('No se puede dividir por cero');
  }
  return Number(a) / divisor;
}

function potencia(a, b) {
  return Number(a) ** Number(b);
}

module.exports = { sumar, multiplicar, restar, dividir, potencia };