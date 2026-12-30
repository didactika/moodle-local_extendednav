---
id: UC-015
name: deleteNodes
title: Delete items
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Delete items — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/deleteNodes/README.md) | [Analysis](../../../analysis/use-cases/deleteNodes/README.md) | [Design](../../../design/use-cases/deleteNodes/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/deleteNodes/README.md#tests) |

Design: [README](../../../design/use-cases/deleteNodes/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `change_nodes::delete` | web service | `classes/external/change_nodes.php:143` | yes |
| `manager::delete` | method | `classes/local/node/manager.php:311` | yes |
| `base::can_delete` | method | `classes/menu/base.php:128` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| Custom nodes can be deleted and core nodes cannot | main flow, A1 | `tests/behat/node_form.feature:145` | passing |
| delete_parent_keeps_children_in_place | A3 | `tests/local/node/manager_test.php:279` | passing |
| deleting_a_node_deletes_its_exceptions | RN-014 | `tests/local/node/scope_test.php:170` | passing |
| No automated test | A2 |  | not run |
