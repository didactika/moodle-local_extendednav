---
id: UC-025
name: importMenuSettings
title: Follow the menu settings of Moodle
status: draft
origin: code
sourceOfTruth: code
---

# UC-025 Follow the menu settings of Moodle — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/importMenuSettings/README.md) | [Analysis](../../../analysis/use-cases/importMenuSettings/README.md) | **Design** | [Implementation](../../../implementation/use-cases/importMenuSettings/README.md) | [Tests](../../../implementation/use-cases/importMenuSettings/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/importMenuSettings/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `observer::config_log_created` | method | `classes/observer.php:39` |
| `sync_custom_menu::execute` | ad hoc task | `classes/task/sync_custom_menu.php:44` |
| `base::sync_from_config` | method | `classes/menu/base.php:182` |
| `xmldb_local_extendednav_install` | function | `db/install.php:35` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `config_log_created` | `name`, `plugin` | task queued | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | create, update and delete |
| `task_adhoc` | create |
