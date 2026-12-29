---
id: UC-022
name: resetException
title: Return an item to what the site sets
status: draft
origin: code
sourceOfTruth: code
---

# UC-022 Return an item to what the site sets — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/resetException/README.md) | [Analysis](../../../analysis/use-cases/resetException/README.md) | **Design** | [Implementation](../../../implementation/use-cases/resetException/README.md) | [Tests](../../../implementation/use-cases/resetException/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/resetException/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `change_nodes::delete` | web service | `classes/external/change_nodes.php:143` |
| `change_nodes::reset_order` | web service | `classes/external/change_nodes.php:284` |
| `inheritance::drop_content` | method | `classes/local/node/inheritance.php:179` |
| `inheritance::drop_order` | method | `classes/local/node/inheritance.php:157` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_extendednav_delete_nodes` | `menu`, `contextid`, `nodekeys` | `count` | `nopermissions` |
| `local_extendednav_reset_order` | `menu`, `contextid` | `count` | `invalidparameter`, `nopermissions` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | delete or update |
