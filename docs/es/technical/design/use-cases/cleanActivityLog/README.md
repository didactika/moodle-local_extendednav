---
id: UC-010
name: cleanActivityLog
title: Depurar el registro de actividad
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Depurar el registro de actividad — realización del diseño

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/cleanActivityLog/README.md) | [Análisis](../../../analysis/use-cases/cleanActivityLog/README.md) | **Diseño** | [Implementación](../../../implementation/use-cases/cleanActivityLog/README.md) | [Pruebas](../../../implementation/use-cases/cleanActivityLog/README.md#pruebas) |

Análisis: [README](../../../analysis/use-cases/cleanActivityLog/README.md)

## Elementos

| Elemento de diseño | Tipo | Código |
| --- | --- | --- |
| `clean_activity_log::sync` | método | `classes/task/clean_activity_log.php:59` |
| `clean_activity_log::execute` | tarea programada | `classes/task/clean_activity_log.php:83` |
| `clean_activity_log::clean` | método | `classes/task/clean_activity_log.php:95` |
| `settings.php` | ajustes | `settings.php:95` |

## Secuencia

![Secuencia](./sequence.svg)

## Contratos

| Operación | Entrada | Salida | Errores |
| --- | --- | --- | --- |
| `clean_activity_log` | `logretention_enabled`, `logretention` | entradas eliminadas | ninguno |

## Datos que toca

| Tabla o entidad | Operación |
| --- | --- |
| `local_extendednav_log` | eliminar |
| `task_scheduled` | actualizar |
