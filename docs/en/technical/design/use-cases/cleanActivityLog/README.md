---
id: UC-010
name: cleanActivityLog
title: Clean up the activity log
status: draft
origin: code
sourceOfTruth: code
---

# UC-010 Clean up the activity log — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/cleanActivityLog/README.md) | [Analysis](../../../analysis/use-cases/cleanActivityLog/README.md) | **Design** | [Implementation](../../../implementation/use-cases/cleanActivityLog/README.md) | [Tests](../../../implementation/use-cases/cleanActivityLog/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/cleanActivityLog/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `clean_activity_log::sync` | method | `classes/task/clean_activity_log.php:59` |
| `clean_activity_log::execute` | scheduled task | `classes/task/clean_activity_log.php:83` |
| `clean_activity_log::clean` | method | `classes/task/clean_activity_log.php:95` |
| `settings.php` | settings | `settings.php:95` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `clean_activity_log` | `logretention_enabled`, `logretention` | entries deleted | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav_log` | delete |
| `task_scheduled` | update |
