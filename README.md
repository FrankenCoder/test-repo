# fab-test

Módulo mínimo de ejemplo escrito en JavaScript (CommonJS).

## Módulo `sum.js`

`sum.js` exporta la función `sumar(a, b)`, que recibe dos valores y devuelve su suma (`a + b`).

```js
const { sumar } = require('./sum');

sumar(2, 3); // 5
```

## Tests

Los tests usan el runner integrado de Node.js (`node:test`) con `node:assert`, en el archivo `sum.test.js`.

```sh
npm test
```

El script `test` de `package.json` ejecuta `node --test`, que descubre y corre los archivos `*.test.js`.
