---
id: UC-008
name: discoverActivityItems
title: Find the items of a kind of activity
status: draft
origin: code
sourceOfTruth: code
---

# UC-008 Find the items of a kind of activity — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/discoverActivityItems/README.md) | [Analysis](../../../analysis/use-cases/discoverActivityItems/README.md) | **Design** | [Implementation](../../../implementation/use-cases/discoverActivityItems/README.md) | [Tests](../../../implementation/use-cases/discoverActivityItems/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/discoverActivityItems/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `discover_nodes::execute` | web service | `classes/external/discover_nodes.php:58` |
| `discovery::kind` | method | `classes/local/navigation/discovery.php:46` |
| `discovery::all` | method | `classes/local/navigation/discovery.php:84` |
| `task\discover_nodes` | scheduled task | `classes/task/discover_nodes.php:42` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_extendednav_discover_nodes` | `menu` | `activities`, `found` | `invalidparameter`, `nopermissions` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | create a row for each new item |
