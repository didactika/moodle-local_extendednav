---
id: UC-019
name: openActivityLog
title: Ver quién cambió una navegación
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 Ver quién cambió una navegación — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openActivityLog/README.md) | [Análisis](../../../analysis/use-cases/openActivityLog/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/openActivityLog/README.md) | [Pruebas](../../../implementation/use-cases/openActivityLog/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/openActivityLog/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `activity.php` | página | `activity.php:35` |
| `get_activity::execute` | servicio web | `classes/external/get_activity.php:70` |
| `listing\activity::get` | método | `classes/local/listing/activity.php:54` |
| `log::record` | método | `classes/local/node/log.php:44` |
| `copy_activity_log::copy` | método | `classes/task/copy_activity_log.php:81` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `local_extendednav_get_activity` | `menu`, `search`, `actions`, `datefrom`, `dateto`, `page` | `rows`, `total` | `nopermissions` |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav_log` | leer |
