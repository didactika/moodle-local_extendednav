---
id: UC-002
name: reorderNodes
title: Order the items
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Order the items — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/reorderNodes/README.md) | [Analysis](../../../analysis/use-cases/reorderNodes/README.md) | [Design](../../../design/use-cases/reorderNodes/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/reorderNodes/README.md#tests) |

Design: [README](../../../design/use-cases/reorderNodes/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `change_nodes::place` | web service | `classes/external/change_nodes.php:239` | yes |
| `change_nodes::move` | web service | `classes/external/change_nodes.php:195` | yes |
| `manager::save_order` | method | `classes/local/node/manager.php:837` | yes |
| `reorder_nodes::execute` | web service | `classes/external/reorder_nodes.php:58` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| a_node_is_placed_before_a_sibling | main flow, A2 | `tests/local/node/scope_test.php:136` | passing |
| A node is moved with the keyboard on its handle | A1 | `tests/behat/manage_page.feature:17` | passing |
| moving_a_node_changes_only_the_order | A3, RN-013 | `tests/local/node/inheritance_test.php:168` | passing |
