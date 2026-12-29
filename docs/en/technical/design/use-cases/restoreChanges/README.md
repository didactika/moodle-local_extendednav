---
id: UC-021
name: restoreChanges
title: Restore the changes of a course
status: draft
origin: code
sourceOfTruth: code
---

# UC-021 Restore the changes of a course — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/restoreChanges/README.md) | [Analysis](../../../analysis/use-cases/restoreChanges/README.md) | **Design** | [Implementation](../../../implementation/use-cases/restoreChanges/README.md) | [Tests](../../../implementation/use-cases/restoreChanges/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/restoreChanges/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `process_navigation_node` | method | `backup/moodle2/restore_local_extendednav_plugin.class.php:74` |
| `map_activity_conditions` | method | `backup/moodle2/restore_local_extendednav_plugin.class.php:158` |
| `inheritance::settle` | method | `classes/local/node/inheritance.php:209` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `process_navigation_node` | `navigation_node` | row of the context | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | create |
