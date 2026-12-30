---
id: UC-018
name: switchNavigation
title: Turn a navigation or the plugin on or off
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Turn a navigation or the plugin on or off — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/switchNavigation/README.md) | [Analysis](../../../analysis/use-cases/switchNavigation/README.md) | [Design](../../../design/use-cases/switchNavigation/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/switchNavigation/README.md#tests) |

Design: [README](../../../design/use-cases/switchNavigation/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `status.php` | page | `status.php:31` | yes |
| `change_nodes::set_enabled` | web service | `classes/external/change_nodes.php:324` | yes |
| `change_nodes::set_plugin_enabled` | web service | `classes/external/change_nodes.php:360` | yes |
| `menu_manager::is_on` | method | `classes/menu_manager.php:57` | yes |
| `menu_manager::is_enabled` | method | `classes/menu_manager.php:105` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| set_enabled | main flow | `tests/external/node_services_test.php:288` | passing |
| set_plugin_enabled | A2 | `tests/external/node_services_test.php:307` | passing |
| off_while_upgrade_pending | A3 | `tests/menu_manager_test.php:57` | passing |
| navigation_off_blocks_nothing | RN-004 | `tests/local/navigation/access_guard_test.php:262` | passing |
| No automated test | A1 |  | not run |
