---
id: UC-006
name: showPageNavigation
title: See the navigation of a page
status: draft
origin: code
sourceOfTruth: code
---

# UC-006 See the navigation of a page — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/showPageNavigation/README.md) | [Analysis](../../../analysis/use-cases/showPageNavigation/README.md) | **Design** | [Implementation](../../../implementation/use-cases/showPageNavigation/README.md) | [Tests](../../../implementation/use-cases/showPageNavigation/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/showPageNavigation/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `injector::apply` | method | `classes/local/navigation/injector.php:43` |
| `secondary::record_seen` | method | `classes/menu/secondary.php:183` |
| `repository::get_scoped_nodes` | method | `classes/local/node/repository.php:89` |
| `admintree::apply` | method | `classes/menu/admintree.php:265` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `injector::apply` | page | navigation changed | none |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | read; create a row for each new item |
| `config_plugins` | items found of each navigation |
