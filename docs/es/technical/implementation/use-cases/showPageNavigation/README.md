---
id: UC-006
name: showPageNavigation
title: Ver la navegación de una página
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 Ver la navegación de una página — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/showPageNavigation/README.md) | [Análisis](../../../analysis/use-cases/showPageNavigation/README.md) | [Diseño](../../../design/use-cases/showPageNavigation/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/showPageNavigation/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/showPageNavigation/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `injector::apply` | método | `classes/local/navigation/injector.php:43` | sí |
| `secondary::record_seen` | método | `classes/menu/secondary.php:183` | sí |
| `repository::get_scoped_nodes` | método | `classes/local/node/repository.php:89` | sí |
| `admintree::apply` | método | `classes/menu/admintree.php:265` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| A node is hidden and another renamed for a teacher | flujo principal | `tests/behat/secondary_navigation.feature:22` | pasa |
| nodes_seen_get_a_row_once | flujo principal, RN-009 | `tests/local/listing/nodes_test.php:53` | pasa |
| A navigation that is turned off is shown as Moodle draws it | A1 | `tests/behat/secondary_navigation.feature:41` | pasa |
| the_changes_reach_the_tree | A2 | `tests/menu/admintree_test.php:100` | pasa |
| the_nearest_context_wins | RN-012 | `tests/local/node/scope_test.php:53` | pasa |
| Sin prueba automática | A3 |  | sin ejecutar |
