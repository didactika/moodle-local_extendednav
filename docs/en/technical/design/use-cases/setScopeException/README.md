---
id: UC-007
name: setScopeException
title: Change the navigation of a category, a course or an activity
status: draft
origin: code
sourceOfTruth: code
---

# UC-007 Change the navigation of a category, a course or an activity — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/setScopeException/README.md) | [Analysis](../../../analysis/use-cases/setScopeException/README.md) | **Design** | [Implementation](../../../implementation/use-cases/setScopeException/README.md) | [Tests](../../../implementation/use-cases/setScopeException/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/setScopeException/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `context.php` | page | `context.php:33` |
| `context_scope::can` | method | `classes/local/navigation/context_scope.php:273` |
| `context_scope::menus` | method | `classes/local/navigation/context_scope.php:198` |
| `manager::save_scoped` | method | `classes/local/node/manager.php:704` |
| `local_extendednav_extend_navigation_course` | function | `lib.php:34` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `context.php` | `contextid`, `menu` | list of the context | `err_scope_context`, `nopermissions` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | create, update or delete the row of the context |
