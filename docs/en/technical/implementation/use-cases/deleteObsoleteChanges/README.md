---
id: UC-026
name: deleteObsoleteChanges
title: Forget what no longer exists
status: draft
origin: code
sourceOfTruth: code
---

# UC-026 Forget what no longer exists — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/deleteObsoleteChanges/README.md) | [Analysis](../../../analysis/use-cases/deleteObsoleteChanges/README.md) | [Design](../../../design/use-cases/deleteObsoleteChanges/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/deleteObsoleteChanges/README.md#tests) |

Design: [README](../../../design/use-cases/deleteObsoleteChanges/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `observer::context_deleted` | method | `classes/observer.php:104` | yes |
| `manager::delete_orphans` | method | `classes/local/node/manager.php:863` | yes |
| `observer::role_deleted` | method | `classes/observer.php:61` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| deleted_contexts | main flow, RN-040 | `tests/observer_test.php:157` | passing |
| role_deleted | A1 | `tests/observer_test.php:137` | passing |
| No automated test | A2 |  | not run |
