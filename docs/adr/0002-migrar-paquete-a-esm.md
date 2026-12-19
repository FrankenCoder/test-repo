# ADR 0002: Migrar el paquete a ES modules (ESM-only)

- **Estado:** Aceptado
- **Fecha:** 2026-12-19
- **Origen:** FAB-2026-12-19-N3-001

## Contexto

El paquete `fab-test@0.1.0` usa CommonJS: `package.json` no declara `"type"`,
`sum.js` reexporta `src/index.js` con `module.exports = require(...)` y los 8
módulos de `src/` (más `validar.js`) y los 2 archivos de test usan
`require`/`module.exports`. `big.js@7.0.1` es dual: su mapa `exports` resuelve
`import` a `./big.mjs` y `require` a `./big.js`. El runner es `node --test`
(descubre `*.test.js`). Se solicita migrar el paquete completo a ES modules y
quedar ESM-only, sin soporte dual CommonJS.

## Decisión

1. Añadir `"type": "module"` a `package.json` (sin añadir `main`/`exports`).
2. Convertir todo archivo `.js` del paquete a `import`/`export` con
   extensiones `.js` explícitas en todos los imports relativos.
3. `src/index.js` mantiene el rol de barrel con re-exportaciones nombradas
   explícitas; `sum.js` pasa a `export * from './src/index.js';`.
4. `big.js` se importa con `import Big from 'big.js';` (resuelve a `big.mjs`,
   que expone `default` y `Big` nombrado).
5. Los tests pasan a `import test from 'node:test'` y `import assert from
   'node:assert'` (se conserva `node:assert` no-strict para no alterar la
   semántica de `assert.equal`).
6. Actualizar el README a ejemplos con `import` y declarar el paquete
   ESM-only.
7. Sin soporte dual: no hay envoltorio CJS, ni campo `exports` condicional, ni
   build. El contrato público (nombres y semántica de `sumar`, `multiplicar`,
   `restar`, `dividir`, `potencia`, `redondear`, `formatear`) no cambia; solo
   cambia el mecanismo de carga.

## Consecuencias

### Positivas

- Un único sistema de módulos, alineado con el estándar y con `big.mjs`.
- Sin herramientas de build ni código dual que mantener.
- La suite `node --test` no cambia de configuración y debe seguir en verde.
- Imports estáticos y tree-shakeable para consumidores modernos.

### Negativas / riesgos

- Cambio incompatible para consumidores que usan `require()`. En versiones
  recientes de Node `require()` puede cargar ESM sin top-level await, pero no es
  el contrato soportado ni probado por este paquete.
- Los imports relativos deben llevar extensión `.js`; omitirla falla en runtime
  (`ERR_MODULE_NOT_FOUND`).
- El punto de entrada sigue sin `main`/`exports` en `package.json`: consumir el
  paquete como dependencia no está definido y queda fuera de alcance.

## Alternativas rechazadas

| Alternativa | Motivo del rechazo |
|---|---|
| Soporte dual (`exports` con ramas `import`/`require` + envoltorio o build CJS) | Duplica código y mantenimiento, exige tooling y contradice la orden explícita de ESM-only. |
| Renombrar todos los archivos a `.mjs` sin `"type": "module"` | Renombra 13 archivos y tests, empeora la DX y contradice la orden de usar `"type": "module"`. |
| Mantener CommonJS | Rechazada por la solicitud del humano. |
