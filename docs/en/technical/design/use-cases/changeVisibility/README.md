---
id: UC-016
name: changeVisibility
title: Show or hide items
status: draft
origin: code
sourceOfTruth: code
---

# UC-016 Show or hide items — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/changeVisibility/README.md) | [Analysis](../../../analysis/use-cases/changeVisibility/README.md) | **Design** | [Implementation](../../../implementation/use-cases/changeVisibility/README.md) | [Tests](../../../implementation/use-cases/changeVisibility/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/changeVisibility/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `change_nodes::set_visibility` | web service | `classes/external/change_nodes.php:73` |
| `manager::set_visibility` | method | `classes/local/node/manager.php:649` |
| `access_guard::check_fallbacks` | method | `classes/local/navigation/access_guard.php:352` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_extendednav_set_visibility` | `menu`, `contextid`, `nodekeys`, `visibility`, `hideadmins`, `blockaccess` | `count` | `invalidparameter`, `nopermissions` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | update; create the row of a context |
