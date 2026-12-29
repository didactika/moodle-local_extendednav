---
id: UC-025
name: importMenuSettings
title: Follow the menu settings of Moodle
status: draft
origin: code
sourceOfTruth: code
---

# UC-025 Follow the menu settings of Moodle — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/importMenuSettings/README.md) | [Analysis](../../../analysis/use-cases/importMenuSettings/README.md) | [Design](../../../design/use-cases/importMenuSettings/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/importMenuSettings/README.md#tests) |

Design: [README](../../../design/use-cases/importMenuSettings/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `observer::config_log_created` | method | `classes/observer.php:39` | yes |
| `sync_custom_menu::execute` | ad hoc task | `classes/task/sync_custom_menu.php:44` | yes |
| `base::sync_from_config` | method | `classes/menu/base.php:182` | yes |
| `xmldb_local_extendednav_install` | function | `db/install.php:35` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| custom_menu_changes | main flow | `tests/observer_test.php:68` | passing |
| custom_menu_fields | main flow | `tests/observer_test.php:49` | passing |
| install_creates_empty_core_rows | A2 | `tests/local/node/manager_test.php:293` | passing |
| No automated test | A1 |  | not run |
