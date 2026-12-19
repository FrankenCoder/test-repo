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

Ambas formas son equivalentes y coexisten por compatibilidad hacia atrás: los exports nombrados (`sumar`, `restar`, `multiplicar`, `dividir`, `potencia`, `redondear`, `formatear`) siguen disponibles y no cambian de semántica.

```js
import { sumar, calculadora } from './src/index.js';

sumar(2, 3);              // 5
calculadora.sumar(2, 3);  // 5
```

## Tests

Los tests usan el runner integrado de Node.js (`node:test`) con `node:assert`, en los archivos `*.test.js`. El runner funciona igual con ESM; no requiere configuración adicional.

```sh
npm test
```

El script `test` de `package.json` ejecuta `node --test`, que descubre y corre los archivos `*.test.js`.
