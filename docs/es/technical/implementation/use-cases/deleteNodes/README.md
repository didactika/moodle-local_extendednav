---
id: UC-015
name: deleteNodes
title: Eliminar elementos
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Eliminar elementos — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/deleteNodes/README.md) | [Análisis](../../../analysis/use-cases/deleteNodes/README.md) | [Diseño](../../../design/use-cases/deleteNodes/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/deleteNodes/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/deleteNodes/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `change_nodes::delete` | servicio web | `classes/external/change_nodes.php:143` | sí |
| `manager::delete` | método | `classes/local/node/manager.php:311` | sí |
| `base::can_delete` | método | `classes/menu/base.php:128` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| Custom nodes can be deleted and core nodes cannot | flujo principal, A1 | `tests/behat/node_form.feature:145` | pasa |
| delete_parent_keeps_children_in_place | A3 | `tests/local/node/manager_test.php:279` | pasa |
| deleting_a_node_deletes_its_exceptions | RN-014 | `tests/local/node/scope_test.php:170` | pasa |
| Sin prueba automática | A2 |  | sin ejecutar |
