---
id: UC-001
name: manageNodes
title: Add, change or delete an item
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Add, change or delete an item — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/manageNodes/README.md) | [Analysis](../../../analysis/use-cases/manageNodes/README.md) | **Design** | [Implementation](../../../implementation/use-cases/manageNodes/README.md) | [Tests](../../../implementation/use-cases/manageNodes/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/manageNodes/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `validator::validate` | service | `classes/local/node/validator.php` |
| `manager::create` | service | `classes/local/node/manager.php` |
| `manager::update` | service | `classes/local/node/manager.php` |
| `manager::delete` | service | `classes/local/node/manager.php` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `manager::create(record, events)` | the item | the saved record with its id | invalid item |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | insert, update, delete |
| `logstore_standard_log` | insert (one event per change) |
| `local_extendednav_log` | insert (one event per change) |
