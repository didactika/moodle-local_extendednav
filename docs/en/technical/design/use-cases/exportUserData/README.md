---
id: UC-023
name: exportUserData
title: Export the data of a person
status: draft
origin: code
sourceOfTruth: code
---

# UC-023 Export the data of a person — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/exportUserData/README.md) | [Analysis](../../../analysis/use-cases/exportUserData/README.md) | **Design** | [Implementation](../../../implementation/use-cases/exportUserData/README.md) | [Tests](../../../implementation/use-cases/exportUserData/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/exportUserData/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `provider::get_contexts_for_userid` | method | `classes/privacy/provider.php:87` |
| `provider::export_user_data` | method | `classes/privacy/provider.php:125` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `export_user_data` | `approved_contextlist` | `preferences`, `changes` | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav`, `local_extendednav_log` | read |
