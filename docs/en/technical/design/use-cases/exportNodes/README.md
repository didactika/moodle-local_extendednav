---
id: UC-017
name: exportNodes
title: Export navigations to a file
status: draft
origin: code
sourceOfTruth: code
---

# UC-017 Export navigations to a file — design realization

| Overview | Requirements | Analysis | Design | Implementation | Tests |
| --- | --- | --- | --- | --- | --- |
| [Use cases](../../../requirements/use-case-overview.svg) | [Requirements](../../../requirements/use-cases/exportNodes/README.md) | [Analysis](../../../analysis/use-cases/exportNodes/README.md) | **Design** | [Implementation](../../../implementation/use-cases/exportNodes/README.md) | [Tests](../../../implementation/use-cases/exportNodes/README.md#tests) |

Analysis: [README](../../../analysis/use-cases/exportNodes/README.md)

## Elements

| Design element | Kind | Code target |
| --- | --- | --- |
| `export.php` | page | `export.php:37` |
| `exporter::export_file` | method | `classes/local/io/exporter.php:60` |
| `search_export::execute` | web service | `classes/external/search_export.php:61` |
| `manage_navigation::export_navigations` | web service | `classes/external/manage_navigation.php:244` |

## Sequence

![Sequence](./sequence.svg)

## Contracts

| Operation | Input | Output | Errors |
| --- | --- | --- | --- |
| `export.php` | `menu`, `everything`, `choose`, `contextid` | `application/yaml` | `nopermissions` |
| `local_extendednav_export_navigations` | `menus`, `contextids` | `content` | `invalidparameter` |

## Data touched

| Table or entity | Operation |
| --- | --- |
| `local_extendednav` | read |
