---
id: UC-007
name: setScopeException
title: Cambiar la navegación de una categoría, un curso o una actividad
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Cambiar la navegación de una categoría, un curso o una actividad — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/setScopeException/README.md) | [Análisis](../../../analysis/use-cases/setScopeException/README.md) | [Diseño](../../../design/use-cases/setScopeException/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/setScopeException/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/setScopeException/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `context.php` | página | `context.php:34` | sí |
| `context_scope::can` | método | `classes/local/navigation/context_scope.php:273` | sí |
| `context_scope::menus` | método | `classes/local/navigation/context_scope.php:198` | sí |
| `manager::save_scoped` | método | `classes/local/node/manager.php:704` | sí |
| `local_extendednav_extend_navigation_course` | función | `lib.php:34` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| A teacher hides a node of their course from the page of the course | flujo principal | `tests/behat/context_navigation.feature:27` | pasa |
| The page of a course is only for whoever may see or manage its navigation | A1 | `tests/behat/context_navigation.feature:38` | pasa |
| each_change_takes_its_capability | A2, RN-036 | `tests/external/node_services_test.php:202` | pasa |
| a_node_shown_again_is_no_exception | A3, RN-039 | `tests/local/node/inheritance_test.php:136` | pasa |
