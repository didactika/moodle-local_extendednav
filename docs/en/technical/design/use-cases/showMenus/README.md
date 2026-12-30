---
id: UC-004
name: showMenus
title: See the menus of the site
status: draft
origin: code
sourceOfTruth: code
---

# UC-004 See the menus of the site — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/showMenus/README.md) | [Analysis](../../../analysis/use-cases/showMenus/README.md) | **Design** | [Implementation](../../../implementation/use-cases/showMenus/README.md) | [Tests](../../../implementation/use-cases/showMenus/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/showMenus/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `hooks::extend_primary_navigation` | method | `classes/hooks.php:77` |
| `primary::inject_nodes` | method | `classes/menu/primary.php:288` |
| `usermenu::build_config_value` | method | `classes/menu/usermenu.php:148` |
| `access::is_shown` | method | `classes/local/node/access.php:237` |
| `availability::allows` | method | `classes/local/node/availability.php:62` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `primary_extend` | primary view | nodes added, renamed or removed | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | read, through the cache `nodes` |
