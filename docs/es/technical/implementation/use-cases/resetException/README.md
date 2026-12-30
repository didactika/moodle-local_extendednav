---
id: UC-022
name: resetException
title: Devolver un elemento a lo que establece el sitio
status: draft
origin: code
sourceOfTruth: code
---

# UC-022 Devolver un elemento a lo que establece el sitio — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/resetException/README.md) | [Análisis](../../../analysis/use-cases/resetException/README.md) | [Diseño](../../../design/use-cases/resetException/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/resetException/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/resetException/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `change_nodes::delete` | servicio web | `classes/external/change_nodes.php:143` | sí |
| `change_nodes::reset_order` | servicio web | `classes/external/change_nodes.php:284` | sí |
| `inheritance::drop_content` | método | `classes/local/node/inheritance.php:179` | sí |
| `inheritance::drop_order` | método | `classes/local/node/inheritance.php:157` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| the_order_and_the_nodes_are_apart | flujo principal, A2 | `tests/local/node/inheritance_test.php:190` | pasa |
| Moving a node of a course changes its order and no node, and the order can be given back | A2 | `tests/behat/context_navigation.feature:59` | pasa |
| resetting_the_order_takes_the_capability | A2 | `tests/local/node/inheritance_test.php:224` | pasa |
| Sin prueba automática | A1, A3 |  | sin ejecutar |
