---
id: UC-020
name: openExceptions
title: Ver todas las excepciones del sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-020 Ver todas las excepciones del sitio — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openExceptions/README.md) | [Análisis](../../../analysis/use-cases/openExceptions/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/openExceptions/README.md) | [Pruebas](../../../implementation/use-cases/openExceptions/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/openExceptions/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `exceptions.php` | página | `exceptions.php:29` |
| `get_exceptions::execute` | servicio web | `classes/external/get_exceptions.php:62` |
| `listing\exceptions::get` | método | `classes/local/listing/exceptions.php:48` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_extendednav_get_exceptions` | `search`, `kind`, `page`, `perpage` | `rows`, `total` | `nopermissions` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav` | leer |
