---
id: UC-018
name: switchNavigation
title: Turn a navigation or the plugin on or off
status: draft
origin: code
sourceOfTruth: code
---

# UC-018 Turn a navigation or the plugin on or off — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/switchNavigation/README.md) | [Analysis](../../../analysis/use-cases/switchNavigation/README.md) | **Design** | [Implementation](../../../implementation/use-cases/switchNavigation/README.md) | [Tests](../../../implementation/use-cases/switchNavigation/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/switchNavigation/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `status.php` | page | `status.php:32` |
| `change_nodes::set_enabled` | web service | `classes/external/change_nodes.php:324` |
| `change_nodes::set_plugin_enabled` | web service | `classes/external/change_nodes.php:360` |
| `menu_manager::is_on` | method | `classes/menu_manager.php:57` |
| `menu_manager::is_enabled` | method | `classes/menu_manager.php:105` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_extendednav_set_enabled` | `menu`, `value` | `count` | `nopermissions` |
| `local_extendednav_set_plugin_enabled` | `value` | `count` | `nopermissions` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `config_plugins` | update `enabled_<menu>` and `enable_plugin` |
