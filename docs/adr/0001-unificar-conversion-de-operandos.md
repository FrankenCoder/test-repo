# ADR 0001 — Unificar la conversión de operandos en `validar.js`

- **Fecha:** 2026-12-18
- **Estado:** Aceptado
- **Producción:** FAB-2026-12-18-N2-006

## Contexto

El módulo original `sum.js` convertía los operandos con `Number()` en `sumar`, `restar`, `dividir` y `potencia`, pero `multiplicar` usaba `a * b` (coerción implícita del operador) y `potencia` usaba `Number(a) ** Number(b)`. Al extraer un módulo compartido de validación de operandos (`src/validar.js`) surgió la decisión de si cada operación conservaba su semántica original de conversión o si se unificaba en un único punto.

## Decisión

Todas las operaciones pasan por `validarOperandos(a, b)`, que devuelve `[Number(a), Number(b)]`. Cada módulo de operación aplica su operador sobre esa tupla ya normalizada. `dividir` conserva la validación del divisor cero y el mensaje de error exacto `No se puede dividir por cero`.

## Alternativas consideradas

1. **Preservar la coerción implícita de `multiplicar`** (`a * b`) — descartada: rompe la homogeneidad del módulo compartido y obliga a cada operación a decidir cómo validar.
2. **Duplicar `Number()` en cada módulo** — descartada: contradice el objetivo de un módulo compartido de validación y dificulta cambios futuros de validación.

## Consecuencias

### Positivas

- Una sola fuente de verdad para la conversión de operandos.
- Comportamiento homogéneo y predecible entre las cinco operaciones.
- API pública sin cambios (`sumar`, `multiplicar`, `restar`, `dividir`, `potencia`) para números y texto numérico.
- La suite existente de 9 tests permanece en verde sin modificar aserciones.

### Negativas / riesgos

- Cambio de comportamiento en casos borde no cubiertos por tests: con `BigInt`, `multiplicar(2n, 3n)` y `potencia(2n, 3n)` ahora devuelven `6` y `8` como `Number`, en lugar de `6n` y `8n`.
- Entradas no numéricasosiguen lanzando `TypeError` por `Symbol`, igual que antes en la mayoría de las operaciones.

## Seguimiento

Si en el futuro se requiere soporte explícito de `BigInt`, se revisará esta decisión y se añadirán tests que fijen el contrato antes de cambiar la implementación.
