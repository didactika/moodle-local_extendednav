---
id: UC-011
name: backUpChanges
title: Back up the changes of a course
status: draft
origin: code
sourceOfTruth: code
---

# UC-011 Back up the changes of a course — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/backUpChanges/README.md) | [Analysis](../../../analysis/use-cases/backUpChanges/README.md) | **Design** | [Implementation](../../../implementation/use-cases/backUpChanges/README.md) | [Tests](../../../implementation/use-cases/backUpChanges/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/backUpChanges/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `backup_local_extendednav_plugin::define_nodes` | method | `backup/moodle2/backup_local_extendednav_plugin.class.php:48` |
| `backup_navigation` | setting | `settings.php:37` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `define_nodes` | context of the task | `navigation_node` | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | read |
