---
id: UC-002
name: reorderNodes
title: Order the items
status: draft
origin: code
sourceOfTruth: code
---

# UC-002 Order the items — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/reorderNodes/README.md) | [Analysis](../../../analysis/use-cases/reorderNodes/README.md) | **Design** | [Implementation](../../../implementation/use-cases/reorderNodes/README.md) | [Tests](../../../implementation/use-cases/reorderNodes/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/reorderNodes/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `change_nodes::place` | web service | `classes/external/change_nodes.php:239` |
| `change_nodes::move` | web service | `classes/external/change_nodes.php:195` |
| `manager::save_order` | method | `classes/local/node/manager.php:837` |
| `reorder_nodes::execute` | web service | `classes/external/reorder_nodes.php:58` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_extendednav_place_node` | `menu`, `contextid`, `nodekeys`, `beforekey`, `afterkey` | `count` | `invalidparameter`, `nopermissions` |
| `local_extendednav_move_node` | `menu`, `contextid`, `nodekey`, `direction` | `count` | `invalidparameter` |
| `local_extendednav_reorder_nodes` | `menu`, `ids` | `success` | `invalidparameter` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | update `sortorder`; create the places of a scope |
