---
id: UC-008
name: discoverActivityItems
title: Find the items of a kind of activity
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Find the items of a kind of activity — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/discoverActivityItems/README.md) | [Analysis](../../../analysis/use-cases/discoverActivityItems/README.md) | [Design](../../../design/use-cases/discoverActivityItems/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/discoverActivityItems/README.md#tests) |

Design: [README](../../../design/use-cases/discoverActivityItems/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `discover_nodes::execute` | web service | `classes/external/discover_nodes.php:58` | yes |
| `discovery::kind` | method | `classes/local/navigation/discovery.php:46` | yes |
| `discovery::all` | method | `classes/local/navigation/discovery.php:84` | yes |
| `task\discover_nodes` | scheduled task | `classes/task/discover_nodes.php:42` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| the_items_are_found_in_the_activities | main flow | `tests/menu/activity_test.php:80` | passing |
| the_search_looks_at_the_most_recent_activities | main flow, RN-020 | `tests/menu/activity_test.php:101` | passing |
| a_numbered_item_is_known_by_its_path | RN-021 | `tests/menu/activity_test.php:63` | passing |
| No automated test | A1, A2, A3 |  | not run |
