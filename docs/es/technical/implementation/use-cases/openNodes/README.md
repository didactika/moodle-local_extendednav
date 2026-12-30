---
id: UC-013
name: openNodes
title: Ver los elementos de una navegación
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 Ver los elementos de una navegación — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/openNodes/README.md) | [Análisis](../../../analysis/use-cases/openNodes/README.md) | [Diseño](../../../design/use-cases/openNodes/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/openNodes/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/openNodes/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `ManageNodes` | componente | `js/esm/src/ManageNodes.tsx:376` | sí |
| `get_nodes::execute` | servicio web | `classes/external/get_nodes.php:72` | sí |
| `listing\nodes::get` | método | `classes/local/listing/nodes.php:92` | sí |
| `listing\kinds::get` | método | `classes/local/listing/kinds.php:53` | sí |
| `sample_page::for_navigation` | método | `classes/local/navigation/sample_page.php:34` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| The list is searched and filtered by visibility | flujo principal | `tests/behat/manage_page.feature:54` | pasa |
| the_list_filters_and_counts | flujo principal, RN-035 | `tests/local/listing/nodes_test.php:92` | pasa |
| The tree is browsed one level at a time | A1 | `tests/behat/site_administration.feature:14` | pasa |
| The kinds of activity come in pages, and a search finds the ones of any page | A2 | `tests/behat/context_navigation.feature:116` | pasa |
| Sin prueba automática | A3, A4 |  | sin ejecutar |
