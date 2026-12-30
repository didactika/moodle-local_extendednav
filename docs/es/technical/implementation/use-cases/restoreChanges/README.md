---
id: UC-021
name: restoreChanges
title: Restaurar los cambios de un curso
status: draft
origin: code
sourceOfTruth: code
---

# UC-021 Restaurar los cambios de un curso — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/restoreChanges/README.md) | [Análisis](../../../analysis/use-cases/restoreChanges/README.md) | [Diseño](../../../design/use-cases/restoreChanges/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/restoreChanges/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/restoreChanges/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `process_navigation_node` | método | `backup/moodle2/restore_local_extendednav_plugin.class.php:74` | sí |
| `map_activity_conditions` | método | `backup/moodle2/restore_local_extendednav_plugin.class.php:158` | sí |
| `inheritance::settle` | método | `classes/local/node/inheritance.php:209` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| the_changes_travel_with_the_backup | flujo principal, A1, A2 | `tests/backup_test.php:86` | pasa |
| a_backup_of_before_brings_no_copies | A3 | `tests/backup_test.php:141` | pasa |
