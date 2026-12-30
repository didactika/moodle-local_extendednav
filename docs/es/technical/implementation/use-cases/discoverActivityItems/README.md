---
id: UC-008
name: discoverActivityItems
title: Buscar los elementos de un tipo de actividad
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Buscar los elementos de un tipo de actividad — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/discoverActivityItems/README.md) | [Análisis](../../../analysis/use-cases/discoverActivityItems/README.md) | [Diseño](../../../design/use-cases/discoverActivityItems/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/discoverActivityItems/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/discoverActivityItems/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `discover_nodes::execute` | servicio web | `classes/external/discover_nodes.php:58` | sí |
| `discovery::kind` | método | `classes/local/navigation/discovery.php:46` | sí |
| `discovery::all` | método | `classes/local/navigation/discovery.php:84` | sí |
| `task\discover_nodes` | tarea programada | `classes/task/discover_nodes.php:42` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| the_items_are_found_in_the_activities | flujo principal | `tests/menu/activity_test.php:80` | pasa |
| the_search_looks_at_the_most_recent_activities | flujo principal, RN-020 | `tests/menu/activity_test.php:101` | pasa |
| a_numbered_item_is_known_by_its_path | RN-021 | `tests/menu/activity_test.php:63` | pasa |
| Sin prueba automática | A1, A2, A3 |  | sin ejecutar |
