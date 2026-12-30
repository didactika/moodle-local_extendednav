---
id: UC-009
name: arrangePreferences
title: Organizar mi página de preferencias
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Organizar mi página de preferencias — implementación

| Resumen | Requisitos | Análisis | Diseño | Implementación | Pruebas |
| --- | --- | --- | --- | --- | --- |
| [Casos de uso](../../../requirements/use-case-overview.svg) | [Requisitos](../../../requirements/use-cases/arrangePreferences/README.md) | [Análisis](../../../analysis/use-cases/arrangePreferences/README.md) | [Diseño](../../../design/use-cases/arrangePreferences/README.md) | **Implementación** | [Pruebas](../../../implementation/use-cases/arrangePreferences/README.md#pruebas) |

Diseño: [README](../../../design/use-cases/arrangePreferences/README.md)

## Código

| Elemento | Tipo | Ubicación | Verificado |
| --- | --- | --- | --- |
| `local_extendednav_extend_navigation_user_settings` | función | `lib.php:80` | sí |
| `preferences_injector::apply` | método | `classes/local/navigation/preferences_injector.php:114` | sí |
| `context_scope::PERSONAL` | constante | `classes/local/navigation/context_scope.php:48` | sí |
| `access::is_protected` | método | `classes/local/node/access.php:101` | sí |

## Pruebas

| Prueba | Cubre | Ubicación | Resultado |
| --- | --- | --- | --- |
| A user hides an option of a section and shows it again | flujo principal | `tests/behat/preferences.feature:15` | pasa |
| A user without the capability keeps the page of the site | A1 | `tests/behat/preferences.feature:41` | pasa |
| a_user_saves_their_own_preferences | A3 | `tests/external/manage_navigation_test.php:83` | pasa |
| a_user_arranges_their_own_page | flujo principal, RN-023 | `tests/menu/preferences_test.php:187` | pasa |
| the_tours_are_added_once | RF-022 | `tests/tours_test.php:33` | pasa |
| Sin prueba automática | A2, A4 |  | sin ejecutar |
