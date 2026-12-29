---
id: UC-001
name: createNode
title: Add an item
status: draft
origin: code
sourceOfTruth: code
---

# UC-001 Add an item — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/createNode/README.md) | [Analysis](../../../analysis/use-cases/createNode/README.md) | **Design** | [Implementation](../../../implementation/use-cases/createNode/README.md) | [Tests](../../../implementation/use-cases/createNode/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/createNode/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `edit.php` | page | `edit.php:39` |
| `node_form::validation` | method | `classes/form/node_form.php:448` |
| `validator::validate` | method | `classes/local/node/validator.php:47` |
| `manager::create` | method | `classes/local/node/manager.php:122` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `edit.php` | `menu`, `contextid`, `parent` | redirect to the list | `err_duplicate_key`, `err_url_invalid`, `err_restricted_empty`, `err_admin_hide` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | create |
| `local_extendednav_log` | create |
