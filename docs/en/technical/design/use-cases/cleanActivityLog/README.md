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

## Classes

| Analysis class | Design class | Notes |
| --- | --- | --- |
| LogSettings | `settings.php` | A checkbox and a duration with no upper limit; both call `clean_activity_log::sync` when saved. |
| CleanTask | `local_extendednav\task\clean_activity_log` | `sync()`, `clean()`, `is_wanted()`, `keeps_from()`; schedule in `db/tasks.php`, off until the setting turns it on. |
| ActivityLog | table `local_extendednav_log`, `local_extendednav\local\node\log` | Written by the observer of the events of the nodes; read by `menu` and `timecreated`. |
| (upgrade) | `local_extendednav\task\copy_activity_log` | Copies once the entries from before the table existed. |

## Decisions

- The log of Moodle has every action of the site and no index on the component nor on the navigation, so reading the activity log from it took longer as the site grew. The plugin keeps its own entries, with an index on the navigation and the time. The events still go to the log of Moodle.
- An upgrade only creates the table. The entries from before are copied by a task on demand, from the newest to the oldest, a day at a time through the index of the log of Moodle on the course and the time (the events of the nodes are in no course). The entries of a day and how far it got (`logcopy_before`) are saved in one transaction, so a run that stops neither loses nor repeats any, and a run that spends its time queues the next one.
- The copy only reads the log of Moodle, and leaves out what the clean-up would delete.
- The task is disabled, not only idle, while the clean-up is off, so it does not appear among the tasks that run.

## Sequence

![Sequence](./sequence.svg)
