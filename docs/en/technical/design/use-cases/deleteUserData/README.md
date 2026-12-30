---
id: UC-024
name: deleteUserData
title: Delete the data of people
status: draft
origin: code
sourceOfTruth: code
---

# UC-024 Delete the data of people — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/deleteUserData/README.md) | [Analysis](../../../analysis/use-cases/deleteUserData/README.md) | **Design** | [Implementation](../../../implementation/use-cases/deleteUserData/README.md) | [Tests](../../../implementation/use-cases/deleteUserData/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/deleteUserData/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `provider::delete_data_for_user` | method | `classes/privacy/provider.php:208` |
| `provider::forget_in_log` | method | `classes/privacy/provider.php:175` |
| `observer::user_deleted` | method | `classes/observer.php:89` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `delete_data_for_user` | `approved_contextlist` | none | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | delete |
| `local_extendednav_log` | update `userid`, `ip` |
