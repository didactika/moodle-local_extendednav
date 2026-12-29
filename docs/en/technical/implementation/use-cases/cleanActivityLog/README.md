---
id: UC-010
name: cleanActivityLog
title: Clean up the activity log
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Clean up the activity log — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/cleanActivityLog/README.md) | [Analysis](../../../analysis/use-cases/cleanActivityLog/README.md) | [Design](../../../design/use-cases/cleanActivityLog/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/cleanActivityLog/README.md#tests) |

Design: [README](../../../design/use-cases/cleanActivityLog/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `clean_activity_log::sync` | method | `classes/task/clean_activity_log.php:59` | yes |
| `clean_activity_log::execute` | scheduled task | `classes/task/clean_activity_log.php:83` | yes |
| `clean_activity_log::clean` | method | `classes/task/clean_activity_log.php:95` | yes |
| `settings.php` | settings | `settings.php:95` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| old_entries_are_deleted | main flow, A2 | `tests/task/clean_activity_log_test.php:49` | passing |
| the_task_follows_the_settings | A1, RN-028 | `tests/task/clean_activity_log_test.php:70` | passing |
