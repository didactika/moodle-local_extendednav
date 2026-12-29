---
id: UC-019
name: openActivityLog
title: See who changed a navigation
status: draft
origin: code
sourceOfTruth: code
---

# UC-019 See who changed a navigation — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openActivityLog/README.md) | [Analysis](../../../analysis/use-cases/openActivityLog/README.md) | [Design](../../../design/use-cases/openActivityLog/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/openActivityLog/README.md#tests) |

Design: [README](../../../design/use-cases/openActivityLog/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `activity.php` | page | `activity.php:34` | yes |
| `get_activity::execute` | web service | `classes/external/get_activity.php:70` | yes |
| `listing\activity::get` | method | `classes/local/listing/activity.php:54` | yes |
| `log::record` | method | `classes/local/node/log.php:44` | yes |
| `copy_activity_log::copy` | method | `classes/task/copy_activity_log.php:81` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| the_log_of_a_navigation | main flow | `tests/external/get_activity_test.php:60` | passing |
| the_filters | main flow, A3 | `tests/external/get_activity_test.php:77` | passing |
| A node that is created is listed, and the menu of the actions narrows the list | main flow | `tests/behat/activity_log.feature:19` | passing |
| the_entries_are_copied_once | RN-037 | `tests/task/copy_activity_log_test.php:75` | passing |
| No automated test | A1, A2 |  | not run |
