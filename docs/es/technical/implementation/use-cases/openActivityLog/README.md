---
id: UC-019
name: openActivityLog
title: Ver quién cambió una navegación
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 Ver quién cambió una navegación — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openActivityLog/README.md) | [Análisis](../../../analysis/use-cases/openActivityLog/README.md) | [Diseño](../../../design/use-cases/openActivityLog/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/openActivityLog/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/openActivityLog/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `activity.php` | página | `activity.php:34` | sí |
| `get_activity::execute` | servicio web | `classes/external/get_activity.php:70` | sí |
| `listing\activity::get` | método | `classes/local/listing/activity.php:54` | sí |
| `log::record` | método | `classes/local/node/log.php:44` | sí |
| `copy_activity_log::copy` | método | `classes/task/copy_activity_log.php:81` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| the_log_of_a_navigation | flujo principal | `tests/external/get_activity_test.php:60` | pasa |
| the_filters | flujo principal, A3 | `tests/external/get_activity_test.php:77` | pasa |
| A node that is created is listed, and the menu of the actions narrows the list | flujo principal | `tests/behat/activity_log.feature:19` | pasa |
| the_entries_are_copied_once | RN-037 | `tests/task/copy_activity_log_test.php:75` | pasa |
| Sin prueba automática | A1, A2 |  | sin ejecutar |
