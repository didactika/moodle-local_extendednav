---
id: UC-016
name: changeVisibility
title: Mostrar u ocultar elementos
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Mostrar u ocultar elementos — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/changeVisibility/README.md) | [Análisis](../../../analysis/use-cases/changeVisibility/README.md) | [Diseño](../../../design/use-cases/changeVisibility/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/changeVisibility/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/changeVisibility/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `change_nodes::set_visibility` | servicio web | `classes/external/change_nodes.php:73` | sí |
| `manager::set_visibility` | método | `classes/local/node/manager.php:649` | sí |
| `access_guard::check_fallbacks` | método | `classes/local/navigation/access_guard.php:352` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| A node is hidden and shown again without reloading the page | flujo principal, A1 | `tests/behat/manage_page.feature:25` | pasa |
| Hiding several nodes says which ones it leaves as they are | A2 | `tests/behat/manage_page.feature:77` | pasa |
| which_nodes_can_block_their_address | A3 | `tests/local/listing/nodes_test.php:68` | pasa |
| hiding_blocks_the_address | flujo principal | `tests/external/manage_navigation_test.php:187` | pasa |
| Sin prueba automática | A4 |  | sin ejecutar |
