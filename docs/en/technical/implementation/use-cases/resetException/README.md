---
id: UC-022
name: resetException
title: Return an item to what the site sets
status: draft
origin: code
sourceOfTruth: code
---

# UC-022 Return an item to what the site sets — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/resetException/README.md) | [Analysis](../../../analysis/use-cases/resetException/README.md) | [Design](../../../design/use-cases/resetException/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/resetException/README.md#tests) |

Design: [README](../../../design/use-cases/resetException/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `change_nodes::delete` | web service | `classes/external/change_nodes.php:143` | yes |
| `change_nodes::reset_order` | web service | `classes/external/change_nodes.php:284` | yes |
| `inheritance::drop_content` | method | `classes/local/node/inheritance.php:179` | yes |
| `inheritance::drop_order` | method | `classes/local/node/inheritance.php:157` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| the_order_and_the_nodes_are_apart | main flow, A2 | `tests/local/node/inheritance_test.php:190` | passing |
| Moving a node of a course changes its order and no node, and the order can be given back | A2 | `tests/behat/context_navigation.feature:59` | passing |
| resetting_the_order_takes_the_capability | A2 | `tests/local/node/inheritance_test.php:224` | passing |
| No automated test | A1, A3 |  | not run |
