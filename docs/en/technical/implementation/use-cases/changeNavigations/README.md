---
id: UC-012
name: changeNavigations
title: Change the navigations from another system
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Change the navigations from another system — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/changeNavigations/README.md) | [Analysis](../../../analysis/use-cases/changeNavigations/README.md) | [Design](../../../design/use-cases/changeNavigations/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/changeNavigations/README.md#tests) |

Design: [README](../../../design/use-cases/changeNavigations/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `manage_navigation::get_navigations` | web service | `classes/external/manage_navigation.php:58` | yes |
| `manage_navigation::save_node` | web service | `classes/external/manage_navigation.php:140` | yes |
| `node_service::require_scope` | method | `classes/external/node_service.php:56` | yes |
| `db/services.php` | declaration | `db/services.php:182` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| the_navigations_are_listed | main flow | `tests/external/manage_navigation_test.php:37` | passing |
| a_node_is_saved | main flow, A2 | `tests/external/manage_navigation_test.php:62` | passing |
| a_course_manager_changes_only_their_course | A1 | `tests/external/node_services_test.php:242` | passing |
| a_user_saves_their_own_preferences | A3 | `tests/external/manage_navigation_test.php:83` | passing |
| the_service_holds_every_function | RF-018 | `tests/external/manage_navigation_test.php:127` | passing |
