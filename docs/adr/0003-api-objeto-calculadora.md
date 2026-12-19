# ADR 0003 — API de objeto `calculadora` para agrupar las operaciones

- **Fecha:** 2026-12-19
- **Estado:** Aceptado (aprobado en gate humano, 2026-12-19)
- **Producción:** FAB-2026-12-19-N2-002

## Contexto

El paquete expone siete funciones nombradas (`sumar`, `multiplicar`, `restar`, `dividir`, `potencia`, `redondear`, `formatear`) a través de `src/index.js` (y del barrel de raíz `sum.js`). Se solicita añadir una API agrupada del estilo `calculadora.sumar(2, 3)` sin perder la API actual, y registrar la decisión de diseño.

## Decisión

1. Crear `src/calculadora.js` que importa las cinco operaciones aritméticas desde sus módulos existentes (`sumar.js`, `restar.js`, `multiplicar.js`, `dividir.js`, `potencia.js`) y las agrupa en un objeto literal `calculadora`.
2. Reexportar `calculadora` con nombre desde `src/index.js` (`export { calculadora } from './calculadora.js'`), junto a los exports nombrados actuales. No se añade un export por defecto.
3. El objeto **no se congela** (`Object.freeze`): se mantiene mutable para permitir extensión y mocking en consumidores/tests, a costa de no proteger el namespace frente a mutación accidental.
4. `redondear` y `formatear` no forman parte del objeto: `calculadora` agrupa solo las cinco operaciones aritméticas, coherente con la solicitud original.

## Alternativas consideradas

1. **Export por defecto (`export default calculadora`)** — descartada: el resto de la API es 100 % nombrada y ESM-only; añadir un default introduce una segunda convención de importación y ambigüedad (`import calc` vs `import { calculadora }`). Se mantiene un único estilo nombrado.
2. **Clase `Calculadora` con métodos de instancia/estáticos** — descartada: las operaciones son funciones puras sin estado; una clase obligaría a `new` o a métodos estáticos, añadiendo ceremonia sin beneficio. Un objeto literal es el mínimo idiomático.
3. **Congelar el objeto (`Object.freeze`)** — considerada y descartada por ahora: protegería el namespace, pero es un cambio que puede romper consumidores que extienden o mockean el objeto, y contradice el énfasis en compatibilidad hacia atrás. Se puede añadir en una versión futura sin alterar la lectura.
4. **Duplicar la lógica en `calculadora.js`** — descartada: viola la única fuente de verdad; el objeto reutiliza las funciones existentes.
5. **Incluir `redondear`/`formatear` en el objeto** — descartada: la solicitud acota el objeto a las cinco operaciones aritméticas; añadirlas ampliaría el alcance sin necesidad.

## Consecuencias

### Positivas

- API aditiva: los exports nombrados existentes no cambian ni de nombre ni de semántica.
- Un único punto de verdad: `calculadora` delega en las funciones ya probadas.
- Dos formas de uso coexisten (nombrada y agrupada), documentadas en el README.
- Sin dependencias nuevas ni cambio de módulos.

### Negativas / riesgos

- Doble superficie de API que mantener (nombrada + objeto); cambios futuros deben aplicarse en ambos (aunque comparten implementación).
- El objeto mutable puede ser alterado por consumidores; si se detecta abuso, se reconsiderará congelarlo.
- `Object.keys(calculadora)` expone solo 5 claves, distinto del barrel completo (8); los tests deben distinguir ambas superficies (actualizado `esm.test.js`).

## Seguimiento

Si en el futuro se decide congelar el objeto o añadir `redondear`/`formatear` al objeto, se revisará este ADR y se añadirán tests que fijen el nuevo contrato antes de cambiar la implementación.
