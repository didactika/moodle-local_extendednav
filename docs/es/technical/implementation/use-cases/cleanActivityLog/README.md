---
id: UC-010
name: cleanActivityLog
title: Depurar el registro de actividad
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Depurar el registro de actividad — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/cleanActivityLog/README.md) | [Análisis](../../../analysis/use-cases/cleanActivityLog/README.md) | [Diseño](../../../design/use-cases/cleanActivityLog/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/cleanActivityLog/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/cleanActivityLog/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `clean_activity_log::sync` | método | `classes/task/clean_activity_log.php:59` | sí |
| `clean_activity_log::execute` | tarea programada | `classes/task/clean_activity_log.php:83` | sí |
| `clean_activity_log::clean` | método | `classes/task/clean_activity_log.php:95` | sí |
| `settings.php` | ajustes | `settings.php:95` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| old_entries_are_deleted | flujo principal, A2 | `tests/task/clean_activity_log_test.php:49` | pasa |
| the_task_follows_the_settings | A1, RN-028 | `tests/task/clean_activity_log_test.php:70` | pasa |
