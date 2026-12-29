---
id: UC-009
name: arrangePreferences
title: Arrange my Preferences page
status: draft
origin: code
sourceOfTruth: code
---

# UC-009 Arrange my Preferences page — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/arrangePreferences/README.md) | [Analysis](../../../analysis/use-cases/arrangePreferences/README.md) | [Design](../../../design/use-cases/arrangePreferences/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/arrangePreferences/README.md#tests) |

Design: [README](../../../design/use-cases/arrangePreferences/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `local_extendednav_extend_navigation_user_settings` | function | `lib.php:80` | yes |
| `preferences_injector::apply` | method | `classes/local/navigation/preferences_injector.php:114` | yes |
| `context_scope::PERSONAL` | constant | `classes/local/navigation/context_scope.php:48` | yes |
| `access::is_protected` | method | `classes/local/node/access.php:101` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| A user hides an option of a section and shows it again | main flow | `tests/behat/preferences.feature:15` | passing |
| A user without the capability keeps the page of the site | A1 | `tests/behat/preferences.feature:41` | passing |
| a_user_saves_their_own_preferences | A3 | `tests/external/manage_navigation_test.php:83` | passing |
| a_user_arranges_their_own_page | main flow, RN-023 | `tests/menu/preferences_test.php:187` | passing |
| the_tours_are_added_once | RF-022 | `tests/tours_test.php:33` | passing |
| No automated test | A2, A4 |  | not run |
