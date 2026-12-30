---
id: UC-002
name: reorderNodes
title: Ordenar los elementos
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Ordenar los elementos — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/reorderNodes/README.md) | [Análisis](../../../analysis/use-cases/reorderNodes/README.md) | [Diseño](../../../design/use-cases/reorderNodes/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/reorderNodes/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/reorderNodes/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `change_nodes::place` | servicio web | `classes/external/change_nodes.php:239` | sí |
| `change_nodes::move` | servicio web | `classes/external/change_nodes.php:195` | sí |
| `manager::save_order` | método | `classes/local/node/manager.php:837` | sí |
| `reorder_nodes::execute` | servicio web | `classes/external/reorder_nodes.php:58` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| a_node_is_placed_before_a_sibling | flujo principal, A2 | `tests/local/node/scope_test.php:136` | pasa |
| A node is moved with the keyboard on its handle | A1 | `tests/behat/manage_page.feature:17` | pasa |
| moving_a_node_changes_only_the_order | A3, RN-013 | `tests/local/node/inheritance_test.php:168` | pasa |
