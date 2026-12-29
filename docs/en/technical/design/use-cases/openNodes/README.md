---
id: UC-013
name: openNodes
title: See the items of a navigation
status: draft
origin: code
sourceOfTruth: code
---

# UC-013 See the items of a navigation — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/openNodes/README.md) | [Analysis](../../../analysis/use-cases/openNodes/README.md) | **Design** | [Implementation](../../../implementation/use-cases/openNodes/README.md) | [Tests](../../../implementation/use-cases/openNodes/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/openNodes/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `ManageNodes` | component | `js/esm/src/ManageNodes.tsx:376` |
| `get_nodes::execute` | web service | `classes/external/get_nodes.php:72` |
| `listing\nodes::get` | method | `classes/local/listing/nodes.php:92` |
| `listing\kinds::get` | method | `classes/local/listing/kinds.php:53` |
| `sample_page::for_navigation` | method | `classes/local/navigation/sample_page.php:34` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `local_extendednav_get_nodes` | `menu`, `contextid`, `search`, `parent` | `rows`, `counts`, `ownorder` | `invalidparameter`, `nopermissions` |
| `local_extendednav_get_kinds` | `opens`, `search`, `page` | `rows`, `total` | `nopermissions` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | read |
