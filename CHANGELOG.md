# Changelog

Todas las modificaciones notables de este proyecto se documentan en este archivo.

El formato está basado en [Keep a Changelog](https://keepachangelog.com/es-1.1.0/), y este proyecto adhiere a [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- **feat: añadir historial de operaciones con límite configurable (`obtenerHistorial`, `limpiarHistorial`, `configurarLimiteHistorial`), tests y README** — nivel N3 · Ref: FAB-2026-12-19-N3-003 · commit 172977b · ADR 0004
- **feat: añadir API de objeto `calculadora` manteniendo los exports nombrados, con tests, README y ADR** — nivel N2 · Ref: FAB-2026-12-19-N2-002 · commit 5921715 · ADR 0003
- **feat: añadir `redondear` y `formatear` con big.js (HALF_UP), tests y documentación** — nivel N2 · Ref: FAB-2026-12-18-N2-007 · commit 7da75eb
- **feat: añadir función `potencia` y su test** — nivel N1 · Ref: FAB-2026-12-14-N1-005 · commit 2ea0802
- **feat: añadir función `dividir` con validación de división por cero y sus tests** — nivel N1 · Ref: FAB-2026-12-14-N1-004 · commit 94b0cda
- **feat: añadir función `restar` y su test** — nivel N1 · Ref: FAB-2026-12-14-N1-003 · commit 82b0756
- **feat: añadir función `multiplicar` y su test** — nivel N1 · Ref: FAB-2026-12-13-N1-001 · commit 83a7111
- **docs: README.md con descripción del módulo `sum.js` y cómo ejecutar los tests** — nivel N1 · Ref: FAB-2026-12-14-N1-001

### Changed

- **refactor!: migrar el paquete a ES modules (ESM-only, sin soporte CommonJS)** — nivel N3 · Ref: FAB-2026-12-19-N3-001 · commit 7559bad · ADR 0002
- **refactor: dividir el módulo principal en módulos por responsabilidad bajo `src/`** — nivel N2 · Ref: FAB-2026-12-18-N2-006 · commit ddb9a98

### Fixed

- **fix: `sumar` convierte los argumentos a número antes de sumar** — nivel N1 · Ref: FAB-2026-12-14-N1-002 · commit a15db8b
