---
id: UC-001
name: createNode
title: Añadir un elemento
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Añadir un elemento — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/createNode/README.md) | [Análisis](../../../analysis/use-cases/createNode/README.md) | [Diseño](../../../design/use-cases/createNode/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/createNode/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/createNode/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `edit.php` | página | `edit.php:39` | sí |
| `node_form::validation` | método | `classes/form/node_form.php:448` | sí |
| `validator::validate` | método | `classes/local/node/validator.php:47` | sí |
| `manager::create` | método | `classes/local/node/manager.php:122` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| An administrator adds a custom item from the management page | flujo principal | `tests/behat/primary_navigation.feature:21` | pasa |
| Custom nodes need a title and a URL | A2 | `tests/behat/node_form.feature:127` | pasa |
| Every fallback page cannot be blocked for everyone | A3 | `tests/behat/node_form.feature:113` | pasa |
| A tab of the plugin holds a page, and Add node starts in the level open | A5 | `tests/behat/site_administration.feature:44` | pasa |
| Sin prueba automática | A1, A4 |  | sin ejecutar |
