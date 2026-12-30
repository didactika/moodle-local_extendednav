---
id: UC-014
name: editNode
title: Change an item
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Change an item — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/editNode/README.md) | [Analysis](../../../analysis/use-cases/editNode/README.md) | [Design](../../../design/use-cases/editNode/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/editNode/README.md#tests) |

Design: [README](../../../design/use-cases/editNode/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `edit.php` | page | `edit.php:128` | yes |
| `manager::prepare` | method | `classes/local/node/manager.php:54` | yes |
| `manager::update` | method | `classes/local/node/manager.php:285` | yes |
| `manager::place_after_parent_change` | method | `classes/local/node/manager.php:549` | yes |
| `changes::between` | method | `classes/local/node/changes.php:43` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| Core nodes show their Moodle title and URL as placeholders | main flow, RN-008 | `tests/behat/node_form.feature:13` | passing |
| create_and_update | main flow | `tests/local/node/manager_test.php:128` | passing |
| A restricted node needs roles or access restrictions | A2 | `tests/behat/node_form.feature:52` | passing |
| place_after_parent_change | A3 | `tests/local/node/manager_test.php:259` | passing |
| check_fallbacks | A4 | `tests/local/navigation/access_guard_test.php:171` | passing |
| No automated test | A1, A5 |  | not run |
