---
id: UC-026
name: deleteObsoleteChanges
title: Forget what no longer exists
status: draft
origin: code
sourceOfTruth: code
---

# UC-026 Forget what no longer exists — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/deleteObsoleteChanges/README.md) | [Analysis](../../../analysis/use-cases/deleteObsoleteChanges/README.md) | **Design** | [Implementation](../../../implementation/use-cases/deleteObsoleteChanges/README.md) | [Tests](../../../implementation/use-cases/deleteObsoleteChanges/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/deleteObsoleteChanges/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `observer::context_deleted` | method | `classes/observer.php:104` |
| `manager::delete_orphans` | method | `classes/local/node/manager.php:863` |
| `observer::role_deleted` | method | `classes/observer.php:61` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `context_deleted` | event | rows deleted | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | delete or update `roles` |
