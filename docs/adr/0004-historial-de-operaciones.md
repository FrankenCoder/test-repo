# ADR-0004: Historial de operaciones en memoria con límite configurable

- **Estado:** Aceptado
- **Fecha:** 2026-12-19
- **Origen:** FAB-2026-12-19-N3-003

## Contexto

El paquete es ESM-only, JavaScript puro, sin lint ni build, con tests en `node:test` (`npm test` → `node --test`). Expone las operaciones por dos superficies que conviven desde el ADR 0003: exports nombrados desde `src/index.js` (`sumar`, `restar`, `multiplicar`, `dividir`, `potencia`, `redondear`, `formatear`) y el objeto agrupado `calculadora` (solo las cinco operaciones aritméticas). Las operaciones son funciones puras; la única que lanza hoy es `dividir` (división por cero). Se solicita añadir un historial donde cada operación registre `{ operacion, operandos, resultado, fecha }`, con `obtenerHistorial()`, `limpiarHistorial()` y límite máximo configurable (100 por defecto, descartando las más antiguas), sin romper la API existente.

## Decisión

**Forma y semántica del registro**

- `operacion`: nombre del método invocado (`'sumar'`, `'restar'`, `'multiplicar'`, `'dividir'`, `'potencia'`), no la ruta (`'calculadora.sumar'`).
- `operandos`: array con los argumentos **originales** tal como los recibió la operación (p. ej. `['2', '3']`), sin normalizar a número, para reflejar lo que hizo el consumidor.
- `resultado`: valor devuelto por la operación.
- `fecha`: string ISO 8601 UTC (`new Date().toISOString()`), serializable, comparable y ordenable.
- `obtenerHistorial()` devuelve las entradas en orden cronológico (la más antigua primero), igual que el almacenamiento interno.

**Decisiones de diseño**

1. **Instrumentación solo en el objeto `calculadora`.** `src/calculadora.js` envuelve sus cinco operaciones con un helper local que ejecuta la operación y, solo si no lanza, registra la entrada. Los módulos de operación (`sumar.js`…) no se tocan y los exports nombrados permanecen puros (no registran).
2. **Almacenamiento en memoria con descarte FIFO.** `src/historial.js` mantiene en privado un array y el límite; al registrar, si se alcanzó el techo se descarta la entrada más antigua (`shift`) antes de insertar (`push`). Sin persistencia.
3. **Las operaciones que lanzan error no se registran.** La forma fija de cuatro campos se mantiene y el error ya se propaga al llamador.
4. **Fecha con `new Date()` directo, sin reloj inyectable.** Se testea que `fecha` es una fecha válida y cae entre dos marcas temporales tomadas antes y después de la operación.
5. **Copias defensivas en las lecturas.** `obtenerHistorial()` devuelve un array nuevo con entradas nuevas y `operandos` copiados; el estado interno nunca se expone. Con n ≤ límite el coste es despreciable.
6. **Reducir el límite recorta de inmediato.** `configurarLimiteHistorial(n)` descarta las entradas más antiguas en el acto, de modo que el invariante `obtenerHistorial().length <= límite` siempre se cumple; ampliarlo no recupera lo descartado.
7. **Configurador `configurarLimiteHistorial(limite)`.** Nombre explícito (sufijo `Historial` para desambiguar en un paquete que puede crecer). Acepta solo enteros positivos (`Number.isInteger(limite) && limite > 0`); en caso contrario lanza `RangeError('El límite debe ser un entero positivo')` sin coerción y sin alterar el límite vigente. `0` no deshabilita el historial. No devuelve valor; `limpiarHistorial()` tampoco (vacía las entradas y conserva el límite).
8. **Estado de módulo (singleton).** `historial` y `limite` viven en `src/historial.js`; `registrarOperacion` se exporta desde ese módulo solo para uso interno de `calculadora.js` y **no** se reexporta en `src/index.js`. La API pública nueva son tres funciones: la superficie del barrel raíz pasa de 8 a 11 exports.

## Consecuencias

- **Positivas:** cambio puramente aditivo (los exports nombrados y sus tests no cambian de semántica); un único punto de instrumentación, fácil de testear y de retirar; memoria acotada por el límite; registro serializable para una futura persistencia; las operaciones siguen siendo funciones puras sin efectos secundarios ocultos.
- **Negativas / costos:** asimetría entre superficies (`calculadora.sumar` registra, `sumar` no), que debe documentarse para no sorprender; `calculadora.sumar !== sumar` (se pierde la identidad de funciones) y el objeto mutable del ADR 0003 puede perder los wrappers si un consumidor lo sobrescribe; estado compartido entre todos los importadores del proceso (los tests deben resetearlo); sin persistencia el historial se pierde al reiniciar; reducir el límite descarta datos de forma inmediata e irreversible; `fecha` es string, no `Date`.

## Alternativas rechazadas

| Alternativa | Motivo del rechazo |
|---|---|
| Instrumentar dentro de cada módulo de operación (`sumar.js`, …) | Acopla funciones puras a estado global mutable; toca 5 módulos centrales con riesgo alto de regresión y activaría el registro también en los exports nombrados sin que el consumidor lo pidiera. |
| Envolver también los exports nombrados desde `src/index.js` | Cambia la semántica de funciones hoy puras, amplía la superficie de regresión y exige composición cuidadosa para no duplicar entradas; no hay requisito que lo pida. |
| `Proxy` sobre el objeto `calculadora` | Intercepta llamadas sin reescribir el literal, pero es opaco para depuración, autocompletado y lectura; la ganancia frente al wrapper explícito es mínima. |
| Persistir el historial (archivo, `localStorage`, base de datos) | Introduce I/O, dependencia del entorno y manejo de errores de escritura no solicitados; el paquete es una librería pura y la `fecha` ISO permite persistir después sin cambiar la forma del registro. |
| Registrar las operaciones que lanzan error (`resultado: undefined` o campo `error`) | Rompe la forma fija de cuatro campos o añade un quinto no solicitado; el error ya se propaga al llamador, que puede manejarlo. |
| Reloj inyectable (parámetro o setter solo-para-tests) | Añade API pública o un hook de test para ganar un determinismo que no se necesita: validar `fecha` y su rango temporal cubre el contrato. |
| `fecha` como objeto `Date` en vez de string ISO | Un `Date` es mutable y no se serializa a JSON sin conversión; el string ISO es comparable, ordenable y persistible directamente. |
| Devolver la referencia interna del array | Permite que el consumidor corrompa el historial (push/pop/mutación de entradas); la copia es O(n) con n ≤ límite (100 por defecto), despreciable. |
| Recorte diferido: aplicar el nuevo límite en el próximo registro | `obtenerHistorial()` podría devolver más entradas que el límite configurado; el recorte inmediato es predecible y barato. |
| `configurarLimite` sin sufijo, aceptar `0` para deshabilitar, o coercionar con `Number()` | El nombre corto es ambiguo en un paquete que puede crecer; `0` convertiría todo registro en no-op silencioso (si se necesita, mejor una función explícita); la coerción esconde errores de configuración, a diferencia de los operandos aritméticos donde convertir texto es intencional. |
| Buffer circular en vez de `Array` con `push`/`shift` | Optimización prematura: con un techo de 100 entradas el coste de `shift` es irrelevante y el array es más simple de leer y testear. |
