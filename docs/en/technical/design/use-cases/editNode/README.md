---
id: UC-014
name: editNode
title: Change an item
status: draft
origin: code
sourceOfTruth: code
---

# UC-014 Change an item — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/editNode/README.md) | [Analysis](../../../analysis/use-cases/editNode/README.md) | **Design** | [Implementation](../../../implementation/use-cases/editNode/README.md) | [Tests](../../../implementation/use-cases/editNode/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/editNode/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `edit.php` | page | `edit.php:128` |
| `manager::prepare` | method | `classes/local/node/manager.php:54` |
| `manager::update` | method | `classes/local/node/manager.php:285` |
| `manager::place_after_parent_change` | method | `classes/local/node/manager.php:549` |
| `changes::between` | method | `classes/local/node/changes.php:43` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `edit.php` | `id`, `menu`, `contextid`, `nodekey` | redirect to the list | `err_text_html`, `err_url_forbidden`, `err_parent_thirdlevel`, `err_admin_child` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | update |
| `local_extendednav_log` | create |
