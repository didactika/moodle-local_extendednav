---
id: UC-015
name: deleteNodes
title: Delete items
status: draft
origin: code
sourceOfTruth: code
---

# UC-015 Delete items — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/deleteNodes/README.md) | [Analysis](../../../analysis/use-cases/deleteNodes/README.md) | **Design** | [Implementation](../../../implementation/use-cases/deleteNodes/README.md) | [Tests](../../../implementation/use-cases/deleteNodes/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/deleteNodes/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `change_nodes::delete` | web service | `classes/external/change_nodes.php:143` |
| `manager::delete` | method | `classes/local/node/manager.php:311` |
| `base::can_delete` | method | `classes/menu/base.php:128` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_extendednav_delete_nodes` | `menu`, `contextid` = 0, `nodekeys` | `count` | `invalidparameter`, `nopermissions` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | delete; update the children |
| `local_extendednav_log` | create |
