---
id: UC-012
name: changeNavigations
title: Cambiar las navegaciones desde otro sistema
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Cambiar las navegaciones desde otro sistema — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/changeNavigations/README.md) | [Análisis](../../../analysis/use-cases/changeNavigations/README.md) | [Diseño](../../../design/use-cases/changeNavigations/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/changeNavigations/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/changeNavigations/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `manage_navigation::get_navigations` | servicio web | `classes/external/manage_navigation.php:58` | sí |
| `manage_navigation::save_node` | servicio web | `classes/external/manage_navigation.php:140` | sí |
| `node_service::require_scope` | método | `classes/external/node_service.php:56` | sí |
| `db/services.php` | declaración | `db/services.php:182` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| the_navigations_are_listed | flujo principal | `tests/external/manage_navigation_test.php:37` | pasa |
| a_node_is_saved | flujo principal, A2 | `tests/external/manage_navigation_test.php:62` | pasa |
| a_course_manager_changes_only_their_course | A1 | `tests/external/node_services_test.php:245` | pasa |
| a_user_saves_their_own_preferences | A3 | `tests/external/manage_navigation_test.php:83` | pasa |
| the_service_holds_every_function | RF-018 | `tests/external/manage_navigation_test.php:127` | pasa |
