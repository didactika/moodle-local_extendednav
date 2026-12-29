---
id: UC-006
name: showPageNavigation
title: See the navigation of a page
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 See the navigation of a page — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/showPageNavigation/README.md) | [Analysis](../../../analysis/use-cases/showPageNavigation/README.md) | [Design](../../../design/use-cases/showPageNavigation/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/showPageNavigation/README.md#tests) |

Design: [README](../../../design/use-cases/showPageNavigation/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `injector::apply` | method | `classes/local/navigation/injector.php:43` | yes |
| `secondary::record_seen` | method | `classes/menu/secondary.php:183` | yes |
| `repository::get_scoped_nodes` | method | `classes/local/node/repository.php:89` | yes |
| `admintree::apply` | method | `classes/menu/admintree.php:265` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| A node is hidden and another renamed for a teacher | main flow | `tests/behat/secondary_navigation.feature:22` | passing |
| nodes_seen_get_a_row_once | main flow, RN-009 | `tests/local/listing/nodes_test.php:53` | passing |
| A navigation that is turned off is shown as Moodle draws it | A1 | `tests/behat/secondary_navigation.feature:41` | passing |
| the_changes_reach_the_tree | A2 | `tests/menu/admintree_test.php:100` | passing |
| the_nearest_context_wins | RN-012 | `tests/local/node/scope_test.php:53` | passing |
| No automated test | A3 |  | not run |
