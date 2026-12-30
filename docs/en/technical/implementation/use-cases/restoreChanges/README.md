---
id: UC-021
name: restoreChanges
title: Restore the changes of a course
status: draft
origin: code
sourceOfTruth: code
---

# UC-021 Restore the changes of a course — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/restoreChanges/README.md) | [Analysis](../../../analysis/use-cases/restoreChanges/README.md) | [Design](../../../design/use-cases/restoreChanges/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/restoreChanges/README.md#tests) |

Design: [README](../../../design/use-cases/restoreChanges/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `process_navigation_node` | method | `backup/moodle2/restore_local_extendednav_plugin.class.php:74` | yes |
| `map_activity_conditions` | method | `backup/moodle2/restore_local_extendednav_plugin.class.php:158` | yes |
| `inheritance::settle` | method | `classes/local/node/inheritance.php:209` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| the_changes_travel_with_the_backup | main flow, A1, A2 | `tests/backup_test.php:86` | passing |
| a_backup_of_before_brings_no_copies | A3 | `tests/backup_test.php:141` | passing |
