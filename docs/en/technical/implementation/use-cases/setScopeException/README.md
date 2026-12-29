---
id: UC-007
name: setScopeException
title: Change the navigation of a category, a course or an activity
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Change the navigation of a category, a course or an activity — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/setScopeException/README.md) | [Analysis](../../../analysis/use-cases/setScopeException/README.md) | [Design](../../../design/use-cases/setScopeException/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/setScopeException/README.md#tests) |

Design: [README](../../../design/use-cases/setScopeException/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `context.php` | page | `context.php:33` | yes |
| `context_scope::can` | method | `classes/local/navigation/context_scope.php:273` | yes |
| `context_scope::menus` | method | `classes/local/navigation/context_scope.php:198` | yes |
| `manager::save_scoped` | method | `classes/local/node/manager.php:704` | yes |
| `local_extendednav_extend_navigation_course` | function | `lib.php:34` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| A teacher hides a node of their course from the page of the course | main flow | `tests/behat/context_navigation.feature:27` | passing |
| The page of a course is only for whoever may see or manage its navigation | A1 | `tests/behat/context_navigation.feature:38` | passing |
| each_change_takes_its_capability | A2, RN-036 | `tests/external/node_services_test.php:199` | passing |
| a_node_shown_again_is_no_exception | A3, RN-039 | `tests/local/node/inheritance_test.php:136` | passing |
