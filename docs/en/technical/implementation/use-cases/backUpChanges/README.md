---
id: UC-011
name: backUpChanges
title: Back up the changes of a course
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Back up the changes of a course — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/backUpChanges/README.md) | [Analysis](../../../analysis/use-cases/backUpChanges/README.md) | [Design](../../../design/use-cases/backUpChanges/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/backUpChanges/README.md#tests) |

Design: [README](../../../design/use-cases/backUpChanges/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `backup_local_extendednav_plugin::define_nodes` | method | `backup/moodle2/backup_local_extendednav_plugin.class.php:48` | yes |
| `backup_navigation` | setting | `settings.php:37` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| the_changes_travel_with_the_backup | main flow, A1 | `tests/backup_test.php:86` | passing |
| the_order_travels_with_the_backup | main flow | `tests/backup_test.php:113` | passing |
| No automated test | A2 |  | not run |
