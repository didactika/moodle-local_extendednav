---
id: UC-011
name: backUpChanges
title: Copiar los cambios de un curso
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Copiar los cambios de un curso — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/backUpChanges/README.md) | [Análisis](../../../analysis/use-cases/backUpChanges/README.md) | [Diseño](../../../design/use-cases/backUpChanges/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/backUpChanges/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/backUpChanges/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `backup_local_extendednav_plugin::define_nodes` | método | `backup/moodle2/backup_local_extendednav_plugin.class.php:48` | sí |
| `backup_navigation` | ajuste | `settings.php:37` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| the_changes_travel_with_the_backup | flujo principal, A1 | `tests/backup_test.php:86` | pasa |
| the_order_travels_with_the_backup | flujo principal | `tests/backup_test.php:113` | pasa |
| Sin prueba automática | A2 |  | sin ejecutar |
