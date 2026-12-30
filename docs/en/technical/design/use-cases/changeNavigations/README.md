---
id: UC-012
name: changeNavigations
title: Change the navigations from another system
status: draft
origin: code
sourceOfTruth: code
---

# UC-012 Change the navigations from another system — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/changeNavigations/README.md) | [Analysis](../../../analysis/use-cases/changeNavigations/README.md) | **Design** | [Implementation](../../../implementation/use-cases/changeNavigations/README.md) | [Tests](../../../implementation/use-cases/changeNavigations/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/changeNavigations/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `manage_navigation::get_navigations` | web service | `classes/external/manage_navigation.php:58` |
| `manage_navigation::save_node` | web service | `classes/external/manage_navigation.php:140` |
| `node_service::require_scope` | method | `classes/external/node_service.php:56` |
| `db/services.php` | declaration | `db/services.php:182` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_extendednav_get_navigations` | none | `pluginenabled`, `navigations` | `nopermissions` |
| `local_extendednav_save_node` | `menu`, `contextid`, `nodekey`, `fields` | `id`, `created`, `warnings` | `invalidparameter`, `nopermissions` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | read, create and update |
