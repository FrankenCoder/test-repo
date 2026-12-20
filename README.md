# fab-test

Módulo mínimo de ejemplo escrito en JavaScript (ES modules).

El paquete es ESM-only (`"type": "module"`): se consume con `import`; no se soporta `require()`.

## Módulo `sum.js`

`sum.js` exporta la función `sumar(a, b)`, que recibe dos valores y devuelve su suma (`a + b`).

```js
import { sumar } from './sum.js';

sumar(2, 3); // 5
```

## Módulo `redondear` / `formatear`

`src/redondear.js` exporta `redondear(numero, decimales)`, que devuelve un `number` redondeado a `decimales` posiciones decimales usando redondeo HALF_UP (mitad hacia arriba, alejándose de cero). Evita el error clásico de coma flotante (`1.005` → `1.01`, no `1.00`).

```js
import { redondear } from './src/index.js';

redondear(1.005, 2);     // 1.01
redondear(0.1 + 0.2, 2); // 0.3
```

`src/formatear.js` exporta `formatear(numero, decimales)`, que devuelve un **string** con exactamente `decimales` posiciones decimales, aplicando el mismo redondeo HALF_UP.

```js
import { formatear } from './src/index.js';

formatear(1.005, 2); // "1.01"
formatear(1, 2);     // "1.00"
```

## API de objeto `calculadora`

Además de los exports nombrados, el paquete expone un objeto `calculadora` que agrupa las cinco operaciones aritméticas, para quienes prefieren una API agrupada:

```js
import { calculadora } from './src/index.js';

calculadora.sumar(2, 3);        // 5
calculadora.restar(5, 3);       // 2
calculadora.multiplicar(2, 3);  // 6
calculadora.dividir(6, 2);      // 3
calculadora.potencia(2, 3);     // 8
```

Ambas formas producen los mismos resultados para las cinco operaciones aritméticas y coexisten por compatibilidad hacia atrás: los exports nombrados (`sumar`, `restar`, `multiplicar`, `dividir`, `potencia`, `redondear`, `formatear`) siguen disponibles y no cambian de semántica. No son la misma función: `calculadora.sumar !== sumar`, y solo la superficie del objeto `calculadora` registra en el historial (ver sección "Historial de operaciones" y ADR 0004).

```js
import { sumar, calculadora } from './src/index.js';

sumar(2, 3);              // 5
calculadora.sumar(2, 3);  // 5
```

## Historial de operaciones

Cada operación invocada a través del objeto `calculadora` queda registrada en un historial en memoria. Los exports nombrados (`sumar`, `restar`, …) son funciones puras y **no** registran (asimetría documentada en el ADR 0004).

```js
import { calculadora, obtenerHistorial, limpiarHistorial, configurarLimiteHistorial } from './src/index.js';

calculadora.sumar(2, 3);
calculadora.restar(5, 3);

obtenerHistorial();
// [
//   { operacion: 'sumar', operandos: [2, 3], resultado: 5, fecha: '2026-...' },
//   { operacion: 'restar', operandos: [5, 3], resultado: 2, fecha: '2026-...' },
// ]
```

API:

- `obtenerHistorial()` → copia defensiva del historial: array nuevo, entradas nuevas y `operandos` copiados. Orden cronológico (la más antigua primero).
- `limpiarHistorial()` → vacía las entradas; conserva el límite configurado. No devuelve valor.
- `configurarLimiteHistorial(limite)` → fija el máximo de entradas (por defecto 100). Solo acepta enteros positivos; cualquier otro valor lanza `RangeError('El límite debe ser un entero positivo')` sin alterar el límite vigente. Al reducir por debajo del tamaño actual recorta de inmediato las más antiguas; ampliar no recupera lo descartado. No devuelve valor.

Forma del registro (cuatro campos exactos):

- `operacion`: nombre del método (`'sumar'`, `'restar'`, `'multiplicar'`, `'dividir'`, `'potencia'`).
- `operandos`: array con los argumentos **originales** tal como se recibieron, sin normalizar (p. ej. `calculadora.sumar('2', '3')` → `operandos: ['2', '3']`).
- `resultado`: valor devuelto por la operación.
- `fecha`: string ISO 8601 UTC (`new Date().toISOString()`).

Límite y FIFO: al alcanzar el techo se descarta la entrada más antigua antes de insertar la nueva. Las operaciones que lanzan (p. ej. `dividir(1, 0)`) no se registran y el error se propaga al llamador.

El historial es estado de módulo (singleton) en memoria: se pierde al reiniciar el proceso y es compartido por todos los importadores. Ver ADR 0004.

## Tests

Los tests usan el runner integrado de Node.js (`node:test`) con `node:assert`, en los archivos `*.test.js`. El runner funciona igual con ESM; no requiere configuración adicional.

```sh
npm test
```

El script `test` de `package.json` ejecuta `node --test`, que descubre y corre los archivos `*.test.js`.
