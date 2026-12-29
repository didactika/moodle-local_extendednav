---
id: UC-016
name: changeVisibility
title: Show or hide items
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Show or hide items — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/changeVisibility/README.md) | [Analysis](../../../analysis/use-cases/changeVisibility/README.md) | [Design](../../../design/use-cases/changeVisibility/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/changeVisibility/README.md#tests) |

Design: [README](../../../design/use-cases/changeVisibility/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `change_nodes::set_visibility` | web service | `classes/external/change_nodes.php:73` | yes |
| `manager::set_visibility` | method | `classes/local/node/manager.php:649` | yes |
| `access_guard::check_fallbacks` | method | `classes/local/navigation/access_guard.php:352` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| A node is hidden and shown again without reloading the page | main flow, A1 | `tests/behat/manage_page.feature:25` | passing |
| Hiding several nodes says which ones it leaves as they are | A2 | `tests/behat/manage_page.feature:77` | passing |
| which_nodes_can_block_their_address | A3 | `tests/local/listing/nodes_test.php:70` | passing |
| hiding_blocks_the_address | main flow | `tests/external/manage_navigation_test.php:187` | passing |
| No automated test | A4 |  | not run |
