---
id: UC-004
name: showMenus
title: See the menus of the site
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 See the menus of the site — implementation

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/showMenus/README.md) | [Analysis](../../../analysis/use-cases/showMenus/README.md) | [Design](../../../design/use-cases/showMenus/README.md) | **Implementation** | [Tests](../../../implementation/use-cases/showMenus/README.md#tests) |

Design: [README](../../../design/use-cases/showMenus/README.md)

## Code

| Element | Kind | Location | Verified |
| --- | --- | --- | --- |
| `hooks::extend_primary_navigation` | method | `classes/hooks.php:77` | yes |
| `primary::inject_nodes` | method | `classes/menu/primary.php:288` | yes |
| `usermenu::build_config_value` | method | `classes/menu/usermenu.php:148` | yes |
| `access::is_shown` | method | `classes/local/node/access.php:237` | yes |
| `availability::allows` | method | `classes/local/node/availability.php:62` | yes |

## Tests

| Test | Covers | Location | Result |
| --- | --- | --- | --- |
| Hidden and restricted items are only shown to the right users | main flow | `tests/behat/primary_navigation.feature:82` | passing |
| Nothing changes while the primary navigation is turned off | A1 | `tests/behat/primary_navigation.feature:112` | passing |
| an_administrator_sees_every_node | A2 | `tests/local/node/admin_access_test.php:43` | passing |
| submenus | A3 | `tests/menu/primary_test.php:137` | passing |
| dates_decide_who_sees_a_node | RN-016 | `tests/local/node/availability_test.php:60` | passing |
