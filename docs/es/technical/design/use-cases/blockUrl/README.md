---
id: UC-005
name: blockUrl
title: Abrir una página cuyo elemento está oculto
status: draft
origin: code
sourceOfTruth: code
---

# UC-005 Abrir una página cuyo elemento está oculto — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/blockUrl/README.md) | [Análisis](../../../analysis/use-cases/blockUrl/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/blockUrl/README.md) | [Pruebas](../../../implementation/use-cases/blockUrl/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/blockUrl/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `hooks::before_http_headers` | método | `classes/hooks.php:62` |
| `access_guard::check` | método | `classes/local/navigation/access_guard.php:61` |
| `access_guard::evaluate` | método | `classes/local/navigation/access_guard.php:94` |
| `restricted.php` | página | `restricted.php:32` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `access_guard::evaluate` | dirección, usuario, contexto | nada, una dirección o un texto vacío | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | leer |
