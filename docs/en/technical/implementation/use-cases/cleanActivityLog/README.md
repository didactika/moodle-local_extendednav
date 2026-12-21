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
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/cleanActivityLog/README.md) | [Analysis](../../../analysis/use-cases/cleanActivityLog/README.md) | [Design](../../../design/use-cases/cleanActivityLog/README.md) | **Implementation** | **Tests** |

## Code

| File | Role |
| --- | --- |
| `classes/task/clean_activity_log.php` | The task and its synchronisation with the settings. |
| `classes/local/node/log.php` | The table of the log and the entry of an event. |
| `classes/observer.php` | Writes the entry of each event of a node. |
| `classes/task/copy_activity_log.php` | Copies the entries from before the table existed. |
| `db/tasks.php` | The schedule, disabled by default. |
| `settings.php` | The settings of the clean-up. |
| `db/upgrade.php` | Turns the task off on the sites that already had the plugin, creates the table and asks for the copy. |

## Tests

| Test | What it checks |
| --- | --- |
| `tests/task/clean_activity_log_test.php::test_old_entries_are_deleted` | Only the entries older than the time kept go, and only while the clean-up is on. |
| `tests/task/clean_activity_log_test.php::test_the_task_follows_the_settings` | The task starts off, goes on with the settings and goes off with them. |
| `tests/task/copy_activity_log_test.php` | The entries of the log of Moodle are copied once, a run goes on from the last one, the task ends by itself and what the clean-up would delete is left out. |
